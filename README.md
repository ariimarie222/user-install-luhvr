# luhvr pay

A personal, user-installed Discord app with one command: `/pay`.

The owner can run `/pay` in server channels, bot DMs, regular DMs, and group
DMs. The payment menu is public so customers can use it. Payment details are
shown only to the person who clicks a method button.

## Railway variables

Copy the names from `.env.sample` into Railway. Never commit real payment
details or Discord credentials to GitHub.

Required Discord variables:

- `APP_ID`
- `DISCORD_TOKEN`
- `PUBLIC_KEY`
- `OWNER_USER_ID`

Payment buttons appear automatically when their matching variable is set.

## Commands

Register the global user-install command after setting the Discord variables:

```sh
npm run register
```

Run the interactions service:

```sh
npm start
```

Railway can use `/health` as its health-check endpoint. Set Discord's
Interactions Endpoint URL to:

```text
https://YOUR-RAILWAY-DOMAIN/interactions
```

The Discord application must have User Install enabled. The `/pay` command is
registered with user-install integration type and all three supported contexts:
guild channels, bot DMs, and private/group DMs.
