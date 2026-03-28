const { SlashCommandBuilder } = require("discord.js");
const { fortunes } = require("../../data/fun-data");
const { createEmbed, THEME } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("gunluk-fal")
    .setDescription("Bugunun mini fal yorumunu verir."),
  async execute(interaction) {
    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];

    await interaction.reply({
      embeds: [
        createEmbed("Gunluk Fal", fortune, {
          color: THEME.accent
        })
      ]
    });
  }
};
