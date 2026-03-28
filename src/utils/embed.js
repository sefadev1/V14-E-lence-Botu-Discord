const { EmbedBuilder } = require("discord.js");

const THEME = {
  color: 0xff8a3d,
  accent: 0x5865f2,
  footer: "Eglence Botu • daha parlak, daha kaotik"
};

function createEmbed(title, description, options = {}) {
  const embed = new EmbedBuilder()
    .setColor(options.color || THEME.color)
    .setTitle(title)
    .setDescription(description)
    .setFooter({ text: options.footer || THEME.footer })
    .setTimestamp();

  if (options.thumbnail) {
    embed.setThumbnail(options.thumbnail);
  }

  if (options.image) {
    embed.setImage(options.image);
  }

  if (options.author) {
    embed.setAuthor(options.author);
  }

  if (options.fields) {
    embed.addFields(options.fields);
  }

  return embed;
}

module.exports = { createEmbed, THEME };
