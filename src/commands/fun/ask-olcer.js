const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ask-olcer")
    .setDescription("Ask seviyesini olcer.")
    .addUserOption((option) =>
      option
        .setName("birinci")
        .setDescription("Ilk kisi")
        .setRequired(true)
    )
    .addUserOption((option) =>
      option
        .setName("ikinci")
        .setDescription("Ikinci kisi")
        .setRequired(true)
    ),
  async execute(interaction) {
    const first = interaction.options.getUser("birinci", true);
    const second = interaction.options.getUser("ikinci", true);
    const percentage = Math.floor(Math.random() * 101);

    let note = "Fena degil.";
    if (percentage > 80) note = "Tam bir dizi finali ciftisiniz.";
    else if (percentage > 60) note = "Kimya iyi, devam.";
    else if (percentage < 30) note = "Arkadas kalmaniz evren icin daha saglikli olabilir.";

    await interaction.reply({
      embeds: [createEmbed("Ask Olcer", `${first} + ${second}\nUyum: **%${percentage}**\n${note}`)]
    });
  }
};
