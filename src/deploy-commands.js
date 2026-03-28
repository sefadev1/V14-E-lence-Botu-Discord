const { REST, Routes } = require("discord.js");
const { token, clientId, guildId, rawGuildId } = require("./config");
const { loadCommands } = require("./utils/command-loader");

if (!token || !clientId) {
  throw new Error(".env dosyasinda DISCORD_TOKEN ve CLIENT_ID tanimli olmali.");
}

const { commands } = loadCommands();
const rest = new REST().setToken(token);

async function deploy() {
  if (rawGuildId && !guildId) {
    console.log("GUILD_ID gecersiz gorunuyor. Sayisal bir test sunucusu ID'si girilmedigi icin global yukleme yapilacak.");
  }

  if (guildId) {
    await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands }
    );

    console.log(`${commands.length} komut test sunucusuna yuklendi. Guild ID: ${guildId}`);
    return;
  }

  await rest.put(
    Routes.applicationCommands(clientId),
    { body: commands }
  );

  console.log(`${commands.length} komut global olarak yuklendi. Global komutlar Discord tarafinda gec yayilabilir.`);
}

deploy().catch((error) => {
  console.error("Komut yukleme hatasi:", error);
  process.exit(1);
});
