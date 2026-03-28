const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

const choices = ["tas", "kagit", "makas"];
const beats = {
  tas: "makas",
  kagit: "tas",
  makas: "kagit"
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sps")
    .setDescription("Botla tas kagit makas oynarsin.")
    .addStringOption((option) =>
      option
        .setName("secim")
        .setDescription("Secimini yap")
        .setRequired(true)
        .addChoices(
          { name: "Tas", value: "tas" },
          { name: "Kagit", value: "kagit" },
          { name: "Makas", value: "makas" }
        )
    ),
  async execute(interaction) {
    const userChoice = interaction.options.getString("secim", true);
    const botChoice = choices[Math.floor(Math.random() * choices.length)];

    let result = "Berabere.";
    if (userChoice !== botChoice) {
      result = beats[userChoice] === botChoice ? "Kazandin." : "Bu raundu bot aldi.";
    }

    await interaction.reply({
      embeds: [
        createEmbed("Tas Kagit Makas", `Sen: **${userChoice}**\nBot: **${botChoice}**\nSonuc: **${result}**`)
      ]
    });
  }
};
