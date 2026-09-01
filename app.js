import 'dotenv/config';
import express from 'express';
import { InteractionType, InteractionResponseType } from 'discord-interactions';
import { VerifyDiscordRequest } from './utils.js';
import {
  buildPaymentMenu,
  buildPrivatePaymentResponse,
  getInteractionUserId,
  isOwnerInteraction,
} from './payments.js';
import { buildBotShopResponse } from './botShop.js';

const app = express();
const PORT = process.env.PORT || 3000;
const PAYMENT_USER_IDS = new Set([
  process.env.OWNER_USER_ID,
  '764332417853947934',
].filter(Boolean));

function canUsePaymentCommand(interaction) {
  return PAYMENT_USER_IDS.has(getInteractionUserId(interaction));
}

app.use(express.json({ verify: VerifyDiscordRequest(process.env.PUBLIC_KEY) }));

app.get('/', (_req, res) => res.status(200).send('luhvr pay is online 💗'));
app.get('/health', (_req, res) => res.status(200).json({ ok: true }));

app.post('/interactions', (req, res) => {
  const { type, data } = req.body;

  if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
  }

  if (
    type === InteractionType.APPLICATION_COMMAND &&
    data?.name === 'pay'
  ) {
    if (!canUsePaymentCommand(req.body)) {
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          content: 'This personal payment command can only be used by its owner.',
          flags: 64,
        },
      });
    }

    const menu = buildPaymentMenu(process.env);
    if (menu.components.length === 0) {
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          content: 'No payment methods are configured yet.',
          flags: 64,
        },
      });
    }

    return res.send({
      type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
      data: menu,
    });
  }

  if (
    type === InteractionType.APPLICATION_COMMAND &&
    data?.name === 'bot-shop'
  ) {
    if (!isOwnerInteraction(req.body, process.env.OWNER_USER_ID)) {
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          content: 'This personal bot shop command can only be used by its owner.',
          flags: 64,
        },
      });
    }

    return res.send({
      type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
      data: buildBotShopResponse(),
    });
  }

  if (
    type === InteractionType.MESSAGE_COMPONENT &&
    data?.custom_id?.startsWith('payment:')
  ) {
    const installedOwner =
      req.body.authorizing_integration_owners?.['1'];

    if (
      installedOwner &&
      !PAYMENT_USER_IDS.has(installedOwner)
    ) {
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: { content: 'This payment menu is unavailable.', flags: 64 },
      });
    }

    const method = data.custom_id.slice('payment:'.length);
    const payment = buildPrivatePaymentResponse(method, process.env);

    return res.send({
      type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
      data: payment ?? {
        content: 'That payment method is no longer available.',
        flags: 64,
      },
    });
  }

  console.warn('Unsupported interaction', {
    type,
    command: data?.name,
    userId: getInteractionUserId(req.body),
  });
  return res.status(400).json({ error: 'Unsupported interaction' });
});

app.use((err, _req, res, _next) => {
  console.error('Request failed:', err.message);
  if (!res.headersSent) res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`luhvr pay listening on port ${PORT}`);
});
