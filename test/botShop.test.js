import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBotShopResponse, CUSTOM_BOT_PACKAGES, CUSTOM_BOT_SYSTEMS } from '../botShop.js';

test('bot shop matches the Perk packages and systems', () => {
  const response = buildBotShopResponse();

  assert.match(response.content, /🎀 Arii’s Custom Bots/);
  assert.match(response.content, /🌷 Systems & Features/);
  assert.equal(CUSTOM_BOT_PACKAGES.length, 5);
  assert.equal(CUSTOM_BOT_SYSTEMS.length, 15);
});

test('bot shop response is a public regular message with no embed', () => {
  const response = buildBotShopResponse();
  assert.equal('flags' in response, false);
  assert.equal('embeds' in response, false);
  assert.ok(response.content.length <= 2000);
});
