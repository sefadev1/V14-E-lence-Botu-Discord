const fs = require("fs");
const path = require("path");

function loadCommands() {
  const commands = [];
  const commandMap = new Map();
  const basePath = path.join(__dirname, "..", "commands");

  const categories = fs.readdirSync(basePath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  for (const category of categories) {
    const categoryPath = path.join(basePath, category);
    const files = fs.readdirSync(categoryPath).filter((file) => file.endsWith(".js"));

    for (const file of files) {
      const command = require(path.join(categoryPath, file));
      commands.push(command.data.toJSON());
      commandMap.set(command.data.name, command);
    }
  }

  return { commands, commandMap };
}

module.exports = { loadCommands };
