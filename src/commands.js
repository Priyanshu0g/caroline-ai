const MENU = [
  "🤖 *CAROLINE AI*",
  "",
  "Available starter commands:",
  "• !menu — show this menu",
  "• !help — how to use the bot",
  "• !about — about Caroline",
  "• !mlbb — MLBB tools planned",
  "• !mode tactical — switch reply style (demo)",
  "• !mode savage — switch reply style (demo)",
  "",
  "More modules will be added step by step."
].join("\n");

const HELP = [
  "Send a command starting with !",
  "",
  "Examples: !menu, !mlbb, !mode tactical",
  "",
  "AI chat and MLBB lookups are not connected yet."
].join("\n");

export function getReply(input) {
  const message = (input || "").trim();
  const command = message.toLowerCase();
  if (!message) return null;
  if (["!menu", "menu", "hi", "hello", "hey"].includes(command)) return MENU;
  if (command === "!help") return HELP;
  if (command === "!about") return "Caroline is your modular WhatsApp assistant, built on the official WhatsApp Cloud API.";
  if (command === "!mlbb") return "🎮 *MLBB MODULE — PLANNED*\n\n• Skin collection and collage tools\n• Hero and skin information\n• Draft and counter-pick suggestions\n• 1v1 flex battle\n\nThese features are not connected yet. Password collection and protection bypasses are not supported.";
  if (command.startsWith("!mode ")) {
    const mode = command.slice(6).trim();
    if (["tactical", "savage"].includes(mode)) return `Reply mode set to *${mode}* (demo only). AI personality integration will come later.`;
    return "Available demo modes: tactical, savage. Try !mode tactical";
  }
  if (command.startsWith("!")) return "I don't know that command yet. Send !menu.";
  return "I received your message. AI chat is not connected yet — send !menu to see commands.";
}
