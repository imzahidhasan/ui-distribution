import chalk from "chalk";
import axios from "axios";
import fs from "fs";
import path from "path";

export async function addCommand(componentName) {
  if (!componentName) {
    console.log(chalk.red("Please specify a component name."));
    console.log(chalk.gray("Example: mycli add button"));
    return;
  }

  try {
    // const repoName = "your-ui-components"; // Replace with your repository name
    // const componentsPath = "components"; // Replace with your components folder path

    // const baseUrl = `https://raw.githubusercontent.com/imzahidhasan/${repoName}/main/${componentsPath}`;
      // const componentUrl = `${baseUrl}/${componentName}.tsx`;
      
    const baseUrl = "https://raw.githubusercontent.com/imzahidhasan/Esports-Site/refs/heads/main/src/components/Hero.jsx";

    console.log(`Fetching ${componentName} from your repository...`);
    const response = await axios.get(baseUrl);

    // Create directory if it doesn't exist
    const componentDir = "src/components/ui";
    if (!fs.existsSync(componentDir)) {
      fs.mkdirSync(componentDir, { recursive: true });
    }

    // Write component file
    const filePath = path.join(componentDir, `${componentName}.tsx`);
    fs.writeFileSync(filePath, response.data);

    console.log(chalk.green(`✅ ${componentName} added to ${filePath}`));
  } catch (error) {
    console.log(
      chalk.red(
        `❌ Failed to fetch ${componentName} component from your repository`
      )
    );
    console.log(
      chalk.gray("Make sure the component exists in your GitHub repository")
    );
  }
}
