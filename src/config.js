const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

function parseSnowflake(value) {
  if (!value) {
    return null;
  }

  const normalized = String(value).trim();
  return /^\d{17,20}$/.test(normalized) ? normalized : null;
}

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: parseSnowflake(process.env.GUILD_ID),
  rawGuildId: process.env.GUILD_ID || ""
};
