const { SlashCommandBuilder } = require("discord.js");
const { compliments } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("iltifat")
    .setDescription("Tatli bir iltifat gonderir.")
    .addUserOption((option) =>
      option
        .setName("uye")
        .setDescription("Iltifat gonderilecek uye")
        .setRequired(false)
    ),
  async execute(interaction) {
    const user = interaction.options.getUser("uye") || interaction.user;
    const compliment = compliments[Math.floor(Math.random() * compliments.length)];

    await interaction.reply({
      embeds: [createEmbed("Iltifat Vakti", `${user}\n${compliment}`)]
    });
  }
};
