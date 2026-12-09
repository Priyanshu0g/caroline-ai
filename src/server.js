import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import { getReply } from "./commands.js";
import { sendWhatsAppText } from "./whatsapp.js";

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json({
  verify: (req, res, buffer) => { req.rawBody = Buffer.from(buffer); }
}));

function validMetaSignature(req) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  const signature = req.get("x-hub-signature-256") || "";
  if (!secret || !signature.startsWith("sha256=") || !req.rawBody) return false;
  const expected = "sha256=" + crypto.createHmac("sha256", secret).update(req.rawBody).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.get("/", (req, res) => res.status(200).send("Caroline AI webhook is running."));

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode === "subscribe" && token && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
  res.sendStatus(200);
  if (!validMetaSignature(req)) {
    console.warn("Webhook received without a valid Meta signature.");
    return;
  }
  (async () => {
    for (const entry of req.body?.entry || []) {
      for (const change of entry.changes || []) {
        for (const message of change.value?.messages || []) {
          if (message.type !== "text" || !message.from) continue;
          const reply = getReply(message.text?.body || "");
          if (reply) await sendWhatsAppText(message.from, reply);
        }
      }
    }
  })().catch(error => console.error("Webhook processing error:", error.message));
});

app.listen(port, () => console.log(`Caroline AI listening on port ${port}`));
