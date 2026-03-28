const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sansli-sayi")
    .setDescription("Bugune ozel sansli sayini verir."),
  async execute(interaction) {
    const luckyNumber = Math.floor(Math.random() * 99) + 1;
    const chance = Math.floor(Math.random() * 101);

    await interaction.reply({
      embeds: [
        createEmbed(
          "Sans Analizi",
          `Bugunun sansli sayisi: **${luckyNumber}**\nSans seviyesi: **%${chance}**\nBugun biraz cesur hamleler sana yakisabilir.`
        )
      ]
    });
  }
};
