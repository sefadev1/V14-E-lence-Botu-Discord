const { SlashCommandBuilder } = require("discord.js");
const { roasts } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("roast")
    .setDescription("Yumusak bir saka roast atar.")
    .addUserOption((option) =>
      option
        .setName("uye")
        .setDescription("Roast atilacak uye")
        .setRequired(false)
    ),
  async execute(interaction) {
    const user = interaction.options.getUser("uye") || interaction.user;
    const roast = roasts[Math.floor(Math.random() * roasts.length)];

    await interaction.reply({
      embeds: [createEmbed("Roast Makinesi", `${user}\n${roast}`)]
    });
  }
};
