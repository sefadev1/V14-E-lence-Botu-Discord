const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("emoji-yagmur")
    .setDescription("Secilen emojiyle mini yagmur olusturur.")
    .addStringOption((option) =>
      option
        .setName("emoji")
        .setDescription("Ornek: 😂")
        .setRequired(true)
    ),
  async execute(interaction) {
    const emoji = interaction.options.getString("emoji", true);
    const rain = Array.from({ length: 15 }, () => emoji).join(" ");

    await interaction.reply({
      embeds: [createEmbed("Emoji Yagmuru", rain)]
    });
  }
};
