const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

const answers = [
  "Kesinlikle evet.",
  "Buyuk ihtimalle olur.",
  "Iyi gorunuyor.",
  "Su an belirsiz, tekrar dene.",
  "Pek sanmiyorum.",
  "Maalesef hayir.",
  "Evren buna simdilik sessiz.",
  "Asiri iyi bir fikir gibi."
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName("8ball")
    .setDescription("Soruna gizemli bir cevap verir.")
    .addStringOption((option) =>
      option
        .setName("soru")
        .setDescription("Sormak istedigin soru")
        .setRequired(true)
    ),
  async execute(interaction) {
    const question = interaction.options.getString("soru");

    if (!question) {
      await interaction.reply({
        content: "Bu komut icin bir soru yazmalisin. Komut yeni guncellendiyse `npm run deploy` calistirip tekrar dene.",
        ephemeral: true
      });
      return;
    }

    const answer = answers[Math.floor(Math.random() * answers.length)];

    const embed = createEmbed("8Ball", `Soru: **${question}**\nCevap: **${answer}**`);
    await interaction.reply({ embeds: [embed] });
  }
};
