import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBotShopResponse, CUSTOM_BOT_PACKAGES, CUSTOM_BOT_SYSTEMS } from '../botShop.js';

test('bot shop matches the Perk packages and systems', () => {
  const response = buildBotShopResponse();

  assert.equal(response.embeds.length, 2);
  assert.equal(response.embeds[0].title, '🎀 Arii’s Custom Bots');
  assert.equal(response.embeds[1].title, '🌷 Systems & Features');
  assert.equal(CUSTOM_BOT_PACKAGES.length, 5);
  assert.equal(CUSTOM_BOT_SYSTEMS.length, 15);
});

test('bot shop response is public and contains no ephemeral flag', () => {
  const response = buildBotShopResponse();
  assert.equal('flags' in response, false);
});
