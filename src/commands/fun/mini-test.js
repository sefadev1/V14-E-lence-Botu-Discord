const { SlashCommandBuilder } = require("discord.js");
const { quizQuestions } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("mini-test")
    .setDescription("Kisa bir bilgi sorusu sorar."),
  async execute(interaction) {
    const item = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
    const choices = item.choices.map((choice, index) => `${index + 1}. ${choice}`).join("\n");

    await interaction.reply({
      embeds: [
        createEmbed(
          "Mini Test",
          `${item.question}\n\n${choices}\n\nDogru cevap: **${item.answer}**`
        )
      ]
    });
  }
};
