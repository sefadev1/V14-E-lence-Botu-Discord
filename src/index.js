const { Client, Collection, GatewayIntentBits, Events } = require("discord.js");
const { token } = require("./config");
const { loadCommands } = require("./utils/command-loader");

if (!token) {
  throw new Error(".env dosyasinda DISCORD_TOKEN tanimli degil.");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const { commandMap } = loadCommands();
client.commands = new Collection(commandMap);

client.once(Events.ClientReady, (readyClient) => {
  console.log(`${readyClient.user.tag} aktif ve hazir.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  const command = client.commands.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: "Bu komut bulunamadi.",
      ephemeral: true
    });
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`Komut hatasi (${interaction.commandName}):`, error);

    const payload = error.code === "CommandInteractionOptionNotFound"
      ? {
          content: "Komut secenekleri Discord tarafinda eski kalmis olabilir. `npm run deploy` calistirip komutlari yeniden yukle ve tekrar dene.",
          ephemeral: true
        }
      : {
          content: "Komut calisirken bir hata olustu.",
          ephemeral: true
        };

    if (interaction.deferred || interaction.replied) {
      await interaction.followUp(payload);
    } else {
      await interaction.reply(payload);
    }
  }
});

client.login(token);
