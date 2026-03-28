const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kac-cm")
    .setDescription("Tamamen saka amacli rastgele cm olcer.")
    .addUserOption((option) =>
      option
        .setName("uye")
        .setDescription("Olculecek uye")
        .setRequired(false)
    ),
  async execute(interaction) {
    const user = interaction.options.getUser("uye") || interaction.user;
    const amount = Math.floor(Math.random() * 30) + 1;

    await interaction.reply({
      embeds: [createEmbed("Olcum Sonucu", `**${user.username}** icin tamamen bilimsel sonuc: **${amount} cm**`)]
    });
  }
};
