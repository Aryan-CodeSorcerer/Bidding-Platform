// src/hooks/useChat.js
import { useEffect, useRef, useState } from "react";


const STORAGE_KEY = "support_chat_history_v1";

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function extractOrderId(text) {
  const patterns = [
    /\bORD[-_–—]?(\d{3,})\b/i,
    /#(\d{4,})\b/,
    /\border(?:\s*id)?\s*[:#]?\s*(\d{4,})\b/i,
    /\b(\d{6,})\b/
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[0];
  }
  return null;
}

async function improvedResponder({ text, convoId, history = [], meta = {} } = {}) {
  const t = (text || "").trim();
  const lower = t.toLowerCase();

  if (/(human|agent|representative|support staff|real person|contact support)/i.test(lower)) {
    return {
      reply: "I can connect you with a live support agent. Please confirm you want to escalate and share any order ID if available.",
      meta: { escalate: true },
    };
  }

  const order = extractOrderId(t);
  if (order) {
    const replies = [
      `Thanks — I found a reference to ${order}. I can check the status if you confirm you'd like me to.`,
      `Order ${order} — got it. Would you like a refund check, shipping status, or something else about this order?`,
      `I see ${order}. I can fetch order details for you. Do you want latest shipping status or to speak to an agent about this order?`,
    ];
    return { reply: rand(replies), meta: { orderId: order } };
  }

  if (/(hi|hello|hey|good morning|hiii|hii|good evening)\b/i.test(lower)) {
    return {
      reply: rand([
        "Hi there! 👋 How can I help you with your auction today?",
        "Hello — welcome to Auctionly Support. What can I do for you?",
        "Hey! Need help with a bid, order or account? I'm here to help."
      ])
    };
  }

  if (/(refund|refunds|money back|return)/i.test(lower)) {
    return {
      reply: rand([
        "I'm sorry — I can help with that. Could you share your order ID so I can check the refund status?",
        "Refunds are handled after we verify the order. Please provide your order number and I'll check the details.",
        "I can start a refund request for you. What's the order ID and the reason for the refund?"
      ]),
      meta: { intent: "refund" }
    };
  }

  if (/(price|cost|how much|pricing|fee)/i.test(lower)) {
    return {
      reply: rand([
        "Pricing depends on the item and shipping. Share the auction link or title and I'll pull the listing price.",
        "Do you mean listing price, starting bid, or final sale price? Tell me which item and I'll check.",
        "We show current bid and buy-now (if available) on the auction page. Share the item title so I can look it up."
      ]),
      meta: { intent: "pricing" }
    };
  }

  if (/(account|login|password|sign in|sign-in|reset)/i.test(lower)) {
    return {
      reply: rand([
        "For account problems you can reset your password from the profile page (Forgot password link). Would you like a reset email sent?",
        "If you're having trouble logging in, try resetting your password or tell me the error message you see.",
        "I can help you reset the password. Do you want me to send a password reset link to your email?"
      ]),
      meta: { intent: "account" }
    };
  }

  if (/(cancel order|cancel my order|cancel)/i.test(lower)) {
    return {
      reply: rand([
        "Orders can be cancelled while they are pending payment or if shipment hasn't started. Please share order ID and I will check the status.",
        "I can start a cancellation request. Provide the order number and reason and I'll proceed."
      ]),
      meta: { intent: "cancel" }
    };
  }

  if (/(how to|how do i|how can i|what is|where is)/i.test(lower)) {
    return {
      reply: rand([
        "Good question — could you give me a little more detail so I can be precise? (e.g. which auction, or which page you're on)",
        "I can help with that. Please send the item link or describe the step you’re stuck on and I'll guide you step-by-step.",
        "Here's a general tip: most actions (bid/checkout/profile) are available from the auction page or your dashboard. Tell me which one you need."
      ])
    };
  }

  if (/(thank you|thanks|thx|cheers)/i.test(lower)) {
    return { reply: rand(["You're welcome! Happy bidding 😊", "Anytime — glad to help!", "Thanks — let me know if you need anything else."]) };
  }

  if (t.length < 30 && t.split(" ").length < 5) {
    return {
      reply: rand([
        "Could you give me a little more information? For example: order ID, item title, or what you want me to check.",
        "I didn't quite get that — could you tell me the order number or describe the issue in one sentence?"
      ])
    };
  }

  return {
    reply:
      rand([
        "Thanks — I’ve received your message. I'll look into it. Can you confirm your order ID or the auction title so I can fetch details?",
        "Got it. To help faster, please share the auction link or order number. If this is urgent, say 'agent' to escalate.",
        "I can take a look — please provide any related order numbers or links and I'll search our records."
      ]),
    meta: { intent: "followup" }
  };
}

export default function useChat({
  convoId = "default",
  initial = [],
  storageKey = STORAGE_KEY,
  sendMessageToServer = improvedResponder,
  persist = true,
} = {}) {
  const [messages, setMessages] = useState(() => {
    if (!persist) return initial;
    try {
      const raw = localStorage.getItem(`${storageKey}:${convoId}`);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return initial;
  });

  const messagesRef = useRef(messages);
  useEffect(() => {
    messagesRef.current = messages;
    if (!persist) return;
    try {
      localStorage.setItem(`${storageKey}:${convoId}`, JSON.stringify(messages));
    } catch (e) {}
  }, [messages, storageKey, convoId, persist]);

  const [isTyping, setIsTyping] = useState(false);
  const [sending, setSending] = useState(false);
  const reqRef = useRef(0);

  const reset = () => {
    setMessages([]);
    try {
      localStorage.removeItem(`${storageKey}:${convoId}`);
    } catch (e) {}
  };

  async function sendMessage(text, meta = {}) {
    if (!text || !text.trim()) return;
    const userMsg = {
      id: `u_${Date.now()}`,
      role: "user",
      text: text.trim(),
      createdAt: new Date().toISOString(),
      meta,
    };

    setMessages((prev) => [...prev, userMsg]);

    const historySnapshot = [...(messagesRef.current || []), userMsg];

    setSending(true);
    setIsTyping(true);
    const reqId = ++reqRef.current;

    try {
      const result = await sendMessageToServer({
        text: userMsg.text,
        convoId,
        meta,
        history: historySnapshot,
      });

      if (reqId === reqRef.current) {
        const botMsg = {
          id: `b_${Date.now()}`,
          role: "bot",
          text: result?.reply || "Sorry, I couldn't process that.",
          createdAt: new Date().toISOString(),
          meta: result?.meta || {},
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (err) {
      const errMsg = {
        id: `e_${Date.now()}`,
        role: "bot",
        text: "There was an error contacting the support service. Please try again later.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMsg]);
      console.error("sendMessage error", err);
    } finally {
      setSending(false);
      setIsTyping(false);
    }
  }

  return {
    messages,
    sendMessage,
    isTyping,
    sending,
    reset,
    setMessages,
  };
}
