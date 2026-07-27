import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPaymentMenu,
  buildPrivatePaymentResponse,
  getInteractionUserId,
  isOwnerInteraction,
} from '../payments.js';

const env = {
  CASHAPP_LINK_1: 'https://example.com/cash-one',
  CASHAPP_LINK_2: 'https://example.com/cash-two',
  VENMO_URL: 'https://example.com/venmo',
  PAYPAL_URL: 'https://example.com/paypal',
  APPLE_PAY: 'apple-contact',
  ZELLE: 'zelle-contact',
  LTC_ADDRESS: 'litecoin-address',
};

test('owner detection works in guilds and DMs', () => {
  assert.equal(getInteractionUserId({ member: { user: { id: '1' } } }), '1');
  assert.equal(getInteractionUserId({ user: { id: '2' } }), '2');
  assert.equal(isOwnerInteraction({ user: { id: '2' } }, '2'), true);
  assert.equal(isOwnerInteraction({ user: { id: '3' } }, '2'), false);
});

test('public menu exposes buttons but no payment details', () => {
  const menu = buildPaymentMenu(env);
  const serialized = JSON.stringify(menu);
  assert.equal(menu.components.flatMap((row) => row.components).length, 6);
  for (const secret of Object.values(env)) {
    assert.equal(serialized.includes(secret), false);
  }
});

test('only configured payment methods appear', () => {
  const menu = buildPaymentMenu({ PAYPAL_URL: env.PAYPAL_URL });
  assert.deepEqual(
    menu.components.flatMap((row) => row.components).map((button) => button.label),
    ['PayPal'],
  );
});

test('private responses are ephemeral and preserve useful formatting', () => {
  const cashapp = buildPrivatePaymentResponse('cashapp', env);
  assert.equal(cashapp.flags, 64);
  assert.match(cashapp.embeds[0].description, /<https:\/\/example.com\/cash-one>/);
  assert.match(cashapp.embeds[0].description, /# Note for Cashapp/);
  assert.match(cashapp.embeds[0].description, /\*\*\$1-5\*\*/);

  const litecoin = buildPrivatePaymentResponse('litecoin', env);
  assert.equal(litecoin.flags, 64);
  assert.match(litecoin.embeds[0].description, /```\nlitecoin-address\n```/);
});

test('disabled or unknown methods do not reveal anything', () => {
  assert.equal(buildPrivatePaymentResponse('paypal', {}), null);
  assert.equal(buildPrivatePaymentResponse('unknown', env), null);
});
