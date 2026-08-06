import 'dotenv/config';
import { InstallGlobalCommands } from './utils.js';

export const PAY_COMMAND = {
  name: 'pay',
  type: 1,
  description: 'Show my payment methods',
  integration_types: [1],
  contexts: [0, 1, 2],
};

export const BOT_SHOP_COMMAND = {
  name: 'bot-shop',
  type: 1,
  description: 'Post my custom bot packages and systems',
  integration_types: [1],
  contexts: [0, 1, 2],
};

export const ALL_COMMANDS = [PAY_COMMAND, BOT_SHOP_COMMAND];

if (!process.env.APP_ID) {
  throw new Error('APP_ID is required to register commands.');
}

await InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
