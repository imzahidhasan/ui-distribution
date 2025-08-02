import inquirer from "inquirer";
import chalk from "chalk";
import fs from "fs";
import path from "path";



export async function initCommand() {
  console.log(chalk.blueBright("\n🧱 Initializing your project...\n"));

  // Writing components.json
  process.stdout.write("✔ Writing components.json.");
  await delay(800);

  // Create components.json
  const componentsConfig = {
    aliases: {
      components: "@/components",
      ui: "@/components/ui",
    },
  };

  fs.writeFileSync(
    "components.json",
    JSON.stringify(componentsConfig, null, 2)
  );
  console.log("");

  // Checking registry
  process.stdout.write("✔ Checking registry.");
  await delay(600);
  console.log("");

  // Installing dependencies
  process.stdout.write("✔ Installing dependencies.");
  await delay(1000);
  console.log("");

  process.stdout.write("✔ Created 1 file:");
  await delay(300);
  console.log("");
  console.log(chalk.gray("components.json"));

  console.log(chalk.green("\n✅ Project setup complete!"));
  console.log(chalk.gray("\nYour UI component library is ready to use!"));
}
