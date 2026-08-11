const { SlashCommandBuilder } = require("discord.js");
const { panelComponents, statusComponents, v2Flags, v2PrivateFlags } = require("../../utils/components");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("resgatar")
        .setDescription("Abre o painel para resgatar ou trocar sua casa HypeSquad."),
    async execute(interaction) {
        if (process.env.OWNER_ID && interaction.user.id !== process.env.OWNER_ID) {
            return interaction.reply({
                components: statusComponents({
                    type: "error",
                    title: "Acesso negado",
                    description: "Você não tem permissão para abrir este painel.",
                    details: "Apenas o responsável configurado no sistema pode usar este comando.",
                }),
                flags: v2PrivateFlags,
            });
        }

        await interaction.reply({
            components: panelComponents(),
            flags: v2Flags,
            allowedMentions: { parse: [] },
        });
    },
};
