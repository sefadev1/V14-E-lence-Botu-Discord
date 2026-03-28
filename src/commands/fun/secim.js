const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("secim")
    .setDescription("Virgulle ayirdigin seceneklerden birini secer.")
    .addStringOption((option) =>
      option
        .setName("secenekler")
        .setDescription("Ornek: pizza, hamburger, taco")
        .setRequired(true)
    ),
  async execute(interaction) {
    const raw = interaction.options.getString("secenekler", true);
    const options = raw.split(",").map((item) => item.trim()).filter(Boolean);

    if (options.length < 2) {
      await interaction.reply({
        content: "En az 2 secenek yazmalisin.",
        ephemeral: true
      });
      return;
    }

    const choice = options[Math.floor(Math.random() * options.length)];
    await interaction.reply({
      embeds: [createEmbed("Secim Yapildi", `Adaylar: **${options.join(", ")}**\nSecilen: **${choice}**`)]
    });
  }
};
