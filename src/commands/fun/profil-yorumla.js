const { SlashCommandBuilder } = require("discord.js");
const { profileReviews } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("profil-yorumla")
    .setDescription("Bir kullanicinin profilini eglenceli sekilde yorumlar.")
    .addUserOption((option) =>
      option
        .setName("uye")
        .setDescription("Yorumlanacak uye")
        .setRequired(false)
    ),
  async execute(interaction) {
    const user = interaction.options.getUser("uye") || interaction.user;
    const review = profileReviews[Math.floor(Math.random() * profileReviews.length)];

    await interaction.reply({
      embeds: [createEmbed("Profil Yorumlayici", `${user}\n${review}`)]
    });
  }
};
