import 'dotenv/config';
import { createApp } from './app';
import { config } from './config';

async function main() {
  const cfg = config();
  const app = createApp();

  app.listen(cfg.port, () => {
    console.log(`Server running on http://localhost:${cfg.port}`);
  });
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
