#!/usr/bin/env node

import { Command } from "commander";
import { initCommand } from "../commands/init.js";
import { addCommand } from "../commands/addCommand.js";

const program = new Command();

program
  .name("mycli")
  .description("A CLI to manage your UI components")
  .version("1.0.0");

program
  .command("init")
  .description("Initialize your project")
  .action(initCommand);

program
  .command("add")
  .description("Add a new component")
  .argument("[component]", "Component name to add")
  .action(addCommand);

program.parse();
