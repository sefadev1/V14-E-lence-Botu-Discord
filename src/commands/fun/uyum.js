const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("uyum")
    .setDescription("Iki kisi arasindaki ekip uyumunu olcer.")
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

    await interaction.reply({
      embeds: [createEmbed("Uyum Analizi", `${first} ve ${second} ekip uyumu: **%${percentage}**`)]
    });
  }
};
