const { SlashCommandBuilder } = require("discord.js");
const { truths, dares } = require("../../data/fun-data");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("gercek-mi-cesaret-mi")
    .setDescription("Gercek mi cesaret mi sorusu verir.")
    .addStringOption((option) =>
      option
        .setName("tur")
        .setDescription("Hangi tur secilsin")
        .setRequired(true)
        .addChoices(
          { name: "Gercek", value: "truth" },
          { name: "Cesaret", value: "dare" }
        )
    ),
  async execute(interaction) {
    const type = interaction.options.getString("tur", true);
    const pool = type === "truth" ? truths : dares;
    const item = pool[Math.floor(Math.random() * pool.length)];
    const title = type === "truth" ? "Gercek Sorusu" : "Cesaret Gorevi";

    await interaction.reply({
      embeds: [createEmbed(title, item)]
    });
  }
};
