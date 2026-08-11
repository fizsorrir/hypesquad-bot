const {
    ActionRowBuilder,
    ContainerBuilder,
    MessageFlags,
    SeparatorBuilder,
    SeparatorSpacingSize,
    StringSelectMenuBuilder,
    TextDisplayBuilder,
} = require("discord.js");

const houseNames = {
    bravery: "Bravery",
    brilliance: "Brilliance",
    balance: "Balance",
};

const houseDescriptions = {
    bravery: "Coragem, presença e atitude para representar a House of Bravery.",
    brilliance: "Criatividade, inteligência e inovação para representar a House of Brilliance.",
    balance: "Equilíbrio, calma e harmonia para representar a House of Balance.",
};

const houseEmojis = {
    bravery: "🛡️",
    brilliance: "💎",
    balance: "⚖️",
};

function separator() {
    return new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Small).setDivider(true);
}

function text(content) {
    return new TextDisplayBuilder().setContent(content);
}

function selectRow() {
    const menu = new StringSelectMenuBuilder()
        .setCustomId("hypesquad_select")
        .setPlaceholder("Selecione a casa HypeSquad desejada")
        .addOptions(
            {
                label: "House of Bravery",
                description: houseDescriptions.bravery,
                value: "bravery",
                emoji: houseEmojis.bravery,
            },
            {
                label: "House of Brilliance",
                description: houseDescriptions.brilliance,
                value: "brilliance",
                emoji: houseEmojis.brilliance,
            },
            {
                label: "House of Balance",
                description: houseDescriptions.balance,
                value: "balance",
                emoji: houseEmojis.balance,
            },
        );

    return new ActionRowBuilder().addComponents(menu);
}

function panelComponents() {
    const container = new ContainerBuilder()
        .setAccentColor(0x5865F2)
        .addTextDisplayComponents(text("# ⚡ Painel HypeSquad"))
        .addTextDisplayComponents(text("Escolha abaixo a casa HypeSquad que deseja resgatar ou trocar. O processo é privado e a resposta final aparece somente para você."))
        .addSeparatorComponents(separator())
        .addTextDisplayComponents(text(`## Casas disponíveis\n${houseEmojis.bravery} **Bravery**\n${houseDescriptions.bravery}\n\n${houseEmojis.brilliance} **Brilliance**\n${houseDescriptions.brilliance}\n\n${houseEmojis.balance} **Balance**\n${houseDescriptions.balance}`))
        .addSeparatorComponents(separator())
        .addTextDisplayComponents(text("## Como funciona\n1. Selecione uma casa no menu abaixo.\n2. Informe o token solicitado na janela privada.\n3. Aguarde a confirmação do resgate.\n\n⚠️ Use apenas em sua própria conta e nunca compartilhe dados sensíveis com terceiros."))
        .addActionRowComponents(selectRow());

    return [container];
}

function statusComponents({ type, title, description, details }) {
    const colors = {
        success: 0x2ECC71,
        error: 0xE74C3C,
        warning: 0xF1C40F,
        info: 0x5865F2,
    };

    const icons = {
        success: "✅",
        error: "❌",
        warning: "⚠️",
        info: "ℹ️",
    };

    const container = new ContainerBuilder()
        .setAccentColor(colors[type] || colors.info)
        .addTextDisplayComponents(text(`# ${icons[type] || icons.info} ${title}`))
        .addTextDisplayComponents(text(description));

    if (details) {
        container
            .addSeparatorComponents(separator())
            .addTextDisplayComponents(text(details));
    }

    return [container];
}

function houseLabel(house) {
    return houseNames[house] || house;
}

module.exports = {
    houseLabel,
    panelComponents,
    statusComponents,
    v2Flags: MessageFlags.IsComponentsV2,
    v2PrivateFlags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
};
