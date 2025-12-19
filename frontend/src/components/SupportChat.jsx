// src/components/SupportChat.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import useChat from "../hooks/useChat";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Minimize2, Paperclip } from "lucide-react";


function Timestamp({ iso }) {
  const t = useMemo(() => {
    try {
      return new Date(iso).toLocaleString();
    } catch (e) {
      return iso;
    }
  }, [iso]);
  return <div className="text-[10px] text-slate-400">{t}</div>;
}

export default function SupportChat({
  convoId = "main",
  position = { bottom: 24, right: 24 },
  title = "Support",
  subtitle = "Ask us anything — we're here to help",
  placeholder = "Type a message...",
  initialOpen = false,
  sendMessageToServer = undefined, 
}) {
  
  const chat = useChat({ convoId, sendMessageToServer });

  const [open, setOpen] = useState(initialOpen);
  const [input, setInput] = useState("");
  const [attached, setAttached] = useState([]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight + 200;
  }, [chat.messages, chat.isTyping]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    await chat.sendMessage(input.trim(), { attachments: attached });
    setInput("");
    setAttached([]);
    inputRef.current?.focus();
  };

  const handleFile = (files) => {
    const arr = Array.from(files).slice(0, 3);
    const items = arr.map((f) => ({
      name: f.name,
      size: f.size,
      url: URL.createObjectURL(f),
    }));
    setAttached((prev) => [...prev, ...items]);
  };


   const clearHistory = () => {
    chat.reset();
  };

  return (
    <div style={{ position: "fixed", zIndex: 60, ...position }}>
      <div className="flex flex-col items-end gap-2">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.18 }}
              className="w-[360px] md:w-[420px] bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col"
              role="dialog"
              aria-label="Support chat"
            >
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} />
                  <div>
                    <div className="text-sm font-semibold">{title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={clearHistory} title="clear" className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-300">
                    Clear Chat
                  </button>

                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close chat"
                    className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-hidden">
                <div ref={listRef} className="h-72 overflow-auto px-3 py-3 space-y-3">
                  {chat.messages.length === 0 && (
                    <div className="text-center text-sm text-slate-500 mt-6">Hi 👋 — ask us anything about auctions, payments or delivery.</div>
                  )}

                  {chat.messages.map((m) => (
                    <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`${m.role === "user" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white"} max-w-[80%] px-3 py-2 rounded-lg`}>
                        <div className="text-sm whitespace-pre-wrap">{m.text}</div>
                        <div className="mt-1 flex items-center justify-between gap-3">
                          <Timestamp iso={m.createdAt} />
                          {m.meta?.attachments?.length ? <div className="text-xs text-slate-400">{m.meta.attachments.length} attachments</div> : null}
                        </div>
                      </div>
                    </div>
                  ))}

                  {chat.isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-slate-100 dark:bg-slate-700 px-3 py-2 rounded-lg">
                        <div className="text-sm">Typing…</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSend} className="px-3 py-2 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <label htmlFor={`file-${convoId}`} className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                    <Paperclip size={16} />
                    <input id={`file-${convoId}`} type="file" accept="image/*,application/pdf" multiple onChange={(e) => handleFile(e.target.files)} className="hidden" />
                  </label>

                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 rounded border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900 text-sm outline-none"
                  />
                  <button type="submit" className="inline-flex items-center gap-2 px-3 py-2 rounded bg-indigo-600 text-white" disabled={chat.sending}>
                    <Send size={14} />
                    <span className="sr-only">Send</span>
                  </button>
                </div>

                {attached.length > 0 && (
                  <div className="mt-2 flex gap-2 overflow-x-auto">
                    {attached.map((a, i) => (
                      <div key={i} className="bg-slate-100 dark:bg-slate-700 rounded px-2 py-1 text-xs flex items-center gap-2">
                        <div className="truncate max-w-[120px]">{a.name}</div>
                        <button onClick={() => setAttached((prev) => prev.filter((_, idx) => idx !== i))} className="text-xs">x</button>
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-600 text-white shadow-lg hover:shadow-xl"
          aria-expanded={open}
          aria-controls="support-chat"
        >
          {open ? <Minimize2 size={18} /> : <MessageSquare size={18} />}
          <span className="hidden md:inline">Support</span>
        </motion.button>

       
      </div>
    </div>
  );
}
