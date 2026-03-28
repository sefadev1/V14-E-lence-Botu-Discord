const { SlashCommandBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("yardim")
    .setDescription("Tum eglence komutlarini gosterir."),
  async execute(interaction) {
    const embed = createEmbed(
      "Eglence Komutlari",
      [
        "Bu bot sadece eglence odakli komutlar icin hazirlandi.",
        "",
        "`/8ball`, `/zar`, `/secim`, `/sps`",
        "`/sansli-sayi`, `/gunluk-fal`, `/gunun-ruhu`, `/mini-test`",
        "`/bunu-mu-su-mu`, `/gercek-mi-cesaret-mi`, `/ters-yazi`, `/emoji-yagmur`",
        "`/ask-olcer`, `/uyum`, `/kac-cm`, `/profil-yorumla`",
        "`/iltifat`, `/roast`, `/caps-uret`"
      ].join("\n"),
      {
        author: {
          name: `${interaction.user.username} icin eglence menusu`,
          iconURL: interaction.user.displayAvatarURL()
        }
      }
    );

    await interaction.reply({ embeds: [embed] });
  }
};
