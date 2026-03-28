const { SlashCommandBuilder } = require("discord.js");
const { capTemplates } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("caps-uret")
    .setDescription("Hazir komik caps metni uretir."),
  async execute(interaction) {
    const cap = capTemplates[Math.floor(Math.random() * capTemplates.length)];
    await interaction.reply({ embeds: [createEmbed("Hazir Caps", `\`\`\`\n${cap}\n\`\`\``)] });
  }
};
