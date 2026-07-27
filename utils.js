import 'dotenv/config';
import { verifyKey } from 'discord-interactions';

export function VerifyDiscordRequest(clientKey) {
  return function (req, res, buf) {
    const signature = req.get('X-Signature-Ed25519');
    const timestamp = req.get('X-Signature-Timestamp');

    if (!clientKey || !signature || !timestamp) {
      res.status(401).send('Bad request signature');
      throw new Error('Missing Discord request verification data');
    }

    const isValidRequest = verifyKey(buf, signature, timestamp, clientKey);
    if (!isValidRequest) {
      res.status(401).send('Bad request signature');
      throw new Error('Bad request signature');
    }
  };
}

export async function DiscordRequest(endpoint, options) {
  const url = `https://discord.com/api/v10/${endpoint}`;
  const body = options.body ? JSON.stringify(options.body) : undefined;
  const res = await fetch(url, {
    ...options,
    body,
    headers: {
      Authorization: `Bot ${process.env.DISCORD_TOKEN}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'User-Agent': 'DiscordBot (luhvr-pay, 1.0.0)',
    },
  });

  if (!res.ok) {
    const data = await res.text();
    throw new Error(`Discord API ${res.status}: ${data}`);
  }
  return res;
}

export async function InstallGlobalCommands(appId, commands) {
  return DiscordRequest(`applications/${appId}/commands`, {
    method: 'PUT',
    body: commands,
  });
}
