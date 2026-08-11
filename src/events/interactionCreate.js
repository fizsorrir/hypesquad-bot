const { ActionRowBuilder, Events, ModalBuilder, TextInputBuilder, TextInputStyle } = require("discord.js");
const axios = require("axios");
const logger = require("../utils/logger");
const { houseLabel, statusComponents, v2PrivateFlags } = require("../utils/components");

module.exports = {
    name: Events.InteractionCreate,
    async execute(client, interaction) {
        if (interaction.isChatInputCommand()) {
            const command = client.commands.get(interaction.commandName);

            if (!command) {
                logger.error(`Comando não encontrado: ${interaction.commandName}`);
                return interaction.reply({
                    components: statusComponents({
                        type: "error",
                        title: "Comando indisponível",
                        description: "Este comando não foi carregado corretamente.",
                        details: "Tente novamente em alguns instantes ou avise a equipe responsável.",
                    }),
                    flags: v2PrivateFlags,
                });
            }

            try {
                await command.execute(interaction);
            } catch (error) {
                logger.error(`Falha ao executar ${interaction.commandName}: ${error.message}`);

                const payload = {
                    components: statusComponents({
                        type: "error",
                        title: "Erro ao executar comando",
                        description: "Não consegui concluir esta ação agora.",
                        details: "Tente novamente em alguns instantes. Se o problema continuar, avise a equipe responsável.",
                    }),
                    flags: v2PrivateFlags,
                };

                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp(payload);
                } else {
                    await interaction.reply(payload);
                }
            }

            return;
        }

        if (interaction.isStringSelectMenu() && interaction.customId === "hypesquad_select") {
            const selectedHouse = interaction.values[0];
            logger.info(`Casa selecionada: ${selectedHouse} por ${interaction.user.tag}`);

            const modal = new ModalBuilder()
                .setCustomId(`hypesquad_token_modal_${selectedHouse}`)
                .setTitle(`Resgatar ${houseLabel(selectedHouse)}`);

            const tokenInput = new TextInputBuilder()
                .setCustomId("hypesquad_token_input")
                .setLabel("Token da sua conta Discord")
                .setStyle(TextInputStyle.Short)
                .setPlaceholder("Cole o token aqui para concluir o resgate")
                .setRequired(true);

            modal.addComponents(new ActionRowBuilder().addComponents(tokenInput));
            await interaction.showModal(modal);
            return;
        }

        if (interaction.isModalSubmit() && interaction.customId.startsWith("hypesquad_token_modal_")) {
            const selectedHouse = interaction.customId.replace("hypesquad_token_modal_", "");
            const userToken = interaction.fields.getTextInputValue("hypesquad_token_input").trim();
            const houses = ["bravery", "brilliance", "balance"];
            const houseId = houses.indexOf(selectedHouse.toLowerCase()) + 1;

            await interaction.deferReply({ flags: v2PrivateFlags });

            if (!houseId) {
                return interaction.editReply({
                    components: statusComponents({
                        type: "error",
                        title: "Casa inválida",
                        description: "A casa selecionada não foi reconhecida pelo sistema.",
                        details: "Abra o painel novamente e selecione uma opção válida.",
                    }),
                    flags: v2PrivateFlags,
                });
            }

            try {
                const response = await axios({
                    method: "POST",
                    url: "https://discord.com/api/v9/hypesquad/online",
                    data: { house_id: houseId },
                    headers: {
                        Authorization: userToken,
                        "Content-Type": "application/json",
                    },
                    timeout: 15000,
                });

                if (![200, 204].includes(response.status)) {
                    throw new Error(`Status inesperado: ${response.status}`);
                }

                logger.success(`HypeSquad ${selectedHouse} aplicado para ${interaction.user.tag}`);

                await interaction.editReply({
                    components: statusComponents({
                        type: "success",
                        title: "Insígnia resgatada",
                        description: `Sua casa HypeSquad foi alterada para **${houseLabel(selectedHouse)}** com sucesso.`,
                        details: "Abra seu perfil no Discord para conferir a nova insígnia.",
                    }),
                    flags: v2PrivateFlags,
                });
            } catch (error) {
                logger.error(`Falha ao resgatar HypeSquad para ${interaction.user.tag}: ${error.message}`);

                let title = "Não foi possível resgatar";
                let description = "Ocorreu um erro ao processar sua solicitação.";
                let details = "Verifique os dados informados e tente novamente.";

                if (error.response?.status === 401) {
                    title = "Token inválido";
                    description = "O token informado foi recusado pelo Discord.";
                    details = "Copie o token novamente e confira se ele pertence à sua própria conta.";
                } else if (error.response?.status === 400) {
                    title = "Solicitação inválida";
                    description = "O Discord recusou os dados enviados para esta casa HypeSquad.";
                    details = "Tente selecionar a casa novamente pelo painel.";
                } else if (error.code === "ECONNABORTED") {
                    title = "Tempo esgotado";
                    description = "O Discord demorou demais para responder.";
                    details = "Tente novamente em alguns instantes.";
                }

                await interaction.editReply({
                    components: statusComponents({ type: "error", title, description, details }),
                    flags: v2PrivateFlags,
                });
            }
        }
    },
};
