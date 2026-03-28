const { REST, Routes } = require("discord.js");
const { token, clientId, guildId } = require("./config");

if (!token || !clientId) {
  throw new Error(".env dosyasinda DISCORD_TOKEN ve CLIENT_ID tanimli olmali.");
}

const scope = process.argv[2];
const rest = new REST().setToken(token);

async function clearGuildCommands() {
  if (!guildId) {
    throw new Error("Guild komutlarini silmek icin gecerli bir GUILD_ID gerekli.");
  }

  await rest.put(
    Routes.applicationGuildCommands(clientId, guildId),
    { body: [] }
  );

  console.log(`Guild komutlari temizlendi. Guild ID: ${guildId}`);
}

async function clearGlobalCommands() {
  await rest.put(
    Routes.applicationCommands(clientId),
    { body: [] }
  );

  console.log("Global komutlar temizlendi.");
}

async function main() {
  if (scope === "guild") {
    await clearGuildCommands();
    return;
  }

  if (scope === "global") {
    await clearGlobalCommands();
    return;
  }

  throw new Error("Kullanim: node src/clear-commands.js <guild|global>");
}

main().catch((error) => {
  console.error("Komut temizleme hatasi:", error);
  process.exit(1);
});
