const { SlashCommandBuilder } = require("discord.js");
const { moods } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("gunun-ruhu")
    .setDescription("Bugunun enerjisini soyler."),
  async execute(interaction) {
    const mood = moods[Math.floor(Math.random() * moods.length)];
    await interaction.reply({ embeds: [createEmbed("Gunun Ruhu", mood)] });
  }
};
