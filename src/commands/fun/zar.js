const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("zar")
    .setDescription("Belirttigin yuz sayisina gore zar atar.")
    .addIntegerOption((option) =>
      option
        .setName("yuz")
        .setDescription("Zarin kac yuzlu olacagi")
        .setMinValue(2)
        .setMaxValue(100)
        .setRequired(false)
    ),
  async execute(interaction) {
    const faces = interaction.options.getInteger("yuz") || 6;
    const result = Math.floor(Math.random() * faces) + 1;

    await interaction.reply({
      embeds: [createEmbed("Zar Sonucu", `${faces} yuzlu zar atildi.\nSonuc: **${result}**`)]
    });
  }
};
