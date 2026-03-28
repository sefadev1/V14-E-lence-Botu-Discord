const { SlashCommandBuilder } = require("discord.js");
const { wouldYouRather } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("bunu-mu-su-mu")
    .setDescription("Rastgele bir tercih sorusu uretir."),
  async execute(interaction) {
    const [first, second] = wouldYouRather[Math.floor(Math.random() * wouldYouRather.length)];

    await interaction.reply({
      embeds: [createEmbed("Bunu mu Su mu", `1. **${first}**\n2. **${second}**`)]
    });
  }
};
