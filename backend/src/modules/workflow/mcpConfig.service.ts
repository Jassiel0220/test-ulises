import { renderTemplate } from '../templates/templates.service';

interface MCPConfig {
  [key: string]: {
    command: string;
    args: string[];
    env?: Record<string, string>;
  };
}

export function generateMcpConfig(selectedMcps: string[]): MCPConfig {
  const config: MCPConfig = {};

  if (selectedMcps.includes('playwright')) {
    const playwrightConfig = renderTemplate('playwright', {});
    try {
      const parsed = JSON.parse(playwrightConfig);
      Object.assign(config, parsed);
    } catch {
      // If parsing fails, add default config
      config.playwright = {
        command: 'npx',
        args: ['@playwright/mcp@latest'],
      };
    }
  }

  return config;
}
