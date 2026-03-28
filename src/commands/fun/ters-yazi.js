const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ters-yazi")
    .setDescription("Yazdigin metni ters cevirir.")
    .addStringOption((option) =>
      option
        .setName("metin")
        .setDescription("Terse cevrilecek yazi")
        .setRequired(true)
    ),
  async execute(interaction) {
    const text = interaction.options.getString("metin", true);
    const reversed = [...text].reverse().join("");

    await interaction.reply({
      embeds: [createEmbed("Ters Yazi", `Normal: **${text}**\nTers: **${reversed}**`)]
    });
  }
};
