import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      ".codex-screenshots/**",
      "scripts/**",
      "vscode/**",
    ],
  },
  ...obsidianmd.configs.recommended,
]);
