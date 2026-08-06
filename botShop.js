export const CUSTOM_BOT_PACKAGES = Object.freeze([
  Object.freeze({
    name: '🌸 Mini Bot - $10',
    value: 'Up to 3 basic systems\nCustom colors + embeds\nSetup included',
  }),
  Object.freeze({
    name: '💕 Standard Bot - $20',
    value: 'Up to 5 systems\nCustom branding\nBasic configuration\nSetup included',
  }),
  Object.freeze({
    name: '🎀 Advanced Bot - $35',
    value: 'Up to 7 systems\nAdvanced systems available\nDatabase support when needed\nCustom branding + setup',
  }),
  Object.freeze({
    name: '💗 Premium Bot - $50',
    value: 'Larger multi-system bot\nTickets, payments, verification, vouches & more\nDatabase + saved configuration\nFully customized',
  }),
  Object.freeze({
    name: '✨ Fully Custom - $60-75',
    value: 'For highly customized bots, unique systems, or larger requests\nFinal price depends on complexity',
  }),
]);

export const CUSTOM_BOT_SYSTEMS = Object.freeze([
  '💌 Welcome / Goodbye',
  '🌸 Autoroles',
  '🎀 Reaction Roles',
  '💕 Verification Systems',
  '🎫 Ticket Systems',
  '💳 Payment Systems',
  '⭐ Vouch + Vouch Statistics',
  '🛍️ Marketplace Systems',
  '👥 Queues',
  '🛡️ Moderation',
  '🎉 Giveaways',
  '📋 Applications',
  '📊 Server Statistics',
  '🔧 Custom Commands',
  '✨ Custom Systems Upon Request',
]);

export function buildBotShopResponse() {
  const packages = CUSTOM_BOT_PACKAGES
    .map(({ name, value }) => `**${name}**\n> ${value.replace(/\n/g, '\n> ')}`)
    .join('\n\n');
  const systems = CUSTOM_BOT_SYSTEMS.map(system => `> ${system}`).join('\n');

  return {
    content:
      '# 🎀 Arii’s Custom Bots\n'
      + 'Fully custom-coded Discord bots made specifically for your server ♡\n\n'
      + 'No premade public bots are used - your bot is built & customized to your liking.\n\n'
      + `${packages}\n\n`
      + '## 🌷 Systems & Features\n'
      + 'Mix & match systems to create the bot you want ♡\n\n'
      + `${systems}\n\n`
      + '-# made with love by arii ♡',
  };
}
