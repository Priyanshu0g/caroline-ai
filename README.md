# Caroline AI

A modular WhatsApp assistant starter built with Node.js and the official WhatsApp Cloud API.

## Included
- Webhook verification endpoint
- Incoming text-message handler and outgoing WhatsApp replies
- Starter commands: !menu, !help, !about, !mlbb
- Demo modes: !mode tactical and !mode savage
- Meta webhook signature verification

## Not connected yet
AI chat, MLBB skin scanner/collage, live hero database, draft engine, group administration, and media features are future modules. The bot will not collect passwords or bypass account protections.

## Requirements
- Node.js 20+
- A Meta app configured for WhatsApp Cloud API
- A public HTTPS webhook URL for deployment

## Run locally
1. Copy .env.example to .env.
2. Fill in the WhatsApp Cloud API values in .env.
3. Run npm install.
4. Run npm run dev.
5. Expose the local server through a trusted HTTPS development tunnel and configure Meta's webhook URL as https://YOUR-DOMAIN/webhook.

## Environment variables
- WHATSAPP_TOKEN: Meta access token
- WHATSAPP_PHONE_NUMBER_ID: Cloud API phone number ID
- WHATSAPP_VERIFY_TOKEN: private verification string you choose
- WHATSAPP_APP_SECRET: Meta app secret for webhook signature checks
- META_GRAPH_API_VERSION: supported Graph API version
- PORT: local server port (default 3000)

Never commit .env or share access tokens, app secrets, passwords, or OTPs. If a token is exposed, revoke it and create a replacement.

## Before production
Add persistent event deduplication, retries, rate limiting, monitoring, and robust error handling. Subscribe the webhook to the messages field. Test with a Meta test number before connecting your own business number.

## Project structure
caroline-ai/
  src/commands.js
  src/server.js
  src/whatsapp.js
  .env.example
  .gitignore
  package.json
  README.md
