const EPHEMERAL = 64;
const PINK = 0xf28bb6;

const METHODS = [
  { id: 'cashapp', label: 'Cash App', emoji: '💵' },
  { id: 'applepay', label: 'Apple Pay', emoji: '🍎' },
  { id: 'paypal', label: 'PayPal', emoji: '💙' },
  { id: 'venmo', label: 'Venmo', emoji: '💳' },
  { id: 'zelle', label: 'Zelle', emoji: '💜' },
  { id: 'litecoin', label: 'Litecoin', emoji: '🪙' },
];

export function getInteractionUserId(interaction) {
  return interaction.member?.user?.id ?? interaction.user?.id ?? null;
}

export function isOwnerInteraction(interaction, ownerId) {
  return Boolean(ownerId) && getInteractionUserId(interaction) === ownerId;
}

function isConfigured(method, env) {
  switch (method) {
    case 'cashapp':
      return Boolean(env.CASHAPP_LINK_1 || env.CASHAPP_LINK_2);
    case 'applepay':
      return Boolean(env.APPLE_PAY);
    case 'paypal':
      return Boolean(env.PAYPAL_URL);
    case 'venmo':
      return Boolean(env.VENMO_URL);
    case 'zelle':
      return Boolean(env.ZELLE);
    case 'litecoin':
      return Boolean(env.LTC_ADDRESS);
    default:
      return false;
  }
}

export function buildPaymentMenu(env) {
  const buttons = METHODS.filter(({ id }) => isConfigured(id, env)).map(
    ({ id, label, emoji }) => ({
      type: 2,
      style: 2,
      custom_id: `payment:${id}`,
      label,
      emoji: { name: emoji },
    }),
  );

  const rows = [];
  for (let i = 0; i < buttons.length; i += 5) {
    rows.push({ type: 1, components: buttons.slice(i, i + 5) });
  }

  return {
    embeds: [
      {
        title: '💗 Arii’s Payment Methods',
        description:
          'Choose a payment method below. The private payment details will only be visible to you.',
        color: PINK,
        footer: { text: 'Please confirm the amount before sending.' },
      },
    ],
    components: rows,
    allowed_mentions: { parse: [] },
  };
}

function privateEmbed(title, description) {
  return {
    flags: EPHEMERAL,
    embeds: [
      {
        title,
        description,
        color: PINK,
        footer: { text: 'Please verify the details and amount before sending.' },
      },
    ],
    allowed_mentions: { parse: [] },
  };
}

function clickable(url) {
  return `<${url}>`;
}

function copyable(value) {
  return `\`\`\`\n${value}\n\`\`\``;
}

export function buildPrivatePaymentResponse(method, env) {
  if (!isConfigured(method, env)) return null;

  if (method === 'cashapp') {
    const links = [env.CASHAPP_LINK_1, env.CASHAPP_LINK_2]
      .filter(Boolean)
      .map((url, index) => `${index + 1}. ${clickable(url)}`)
      .join('\n');
    const note = [
      '# Note for Cashapp',
      '**$1-5** - *put the note for* **twix**',
      '**$5-15** - *put the note for* **Mc Donald’s **',
      '**$15-50+** - *put the note for* **sushi**',
      '**$50-100** - *put the note for* **seafood**',
    ].join('\n');
    return privateEmbed('💵 Cash App', `${links}\n\n${note}`);
  }
  if (method === 'paypal') {
    return privateEmbed('💙 PayPal', clickable(env.PAYPAL_URL));
  }
  if (method === 'venmo') {
    return privateEmbed('💳 Venmo', clickable(env.VENMO_URL));
  }
  if (method === 'applepay') {
    return privateEmbed('🍎 Apple Pay', copyable(env.APPLE_PAY));
  }
  if (method === 'zelle') {
    return privateEmbed('💜 Zelle', copyable(env.ZELLE));
  }
  if (method === 'litecoin') {
    return privateEmbed('🪙 Litecoin', copyable(env.LTC_ADDRESS));
  }
  return null;
}
