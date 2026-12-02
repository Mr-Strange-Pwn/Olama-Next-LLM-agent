"use client";

import { useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

export function Copilot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = prompt.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setPrompt("");
    setBusy(true);
    setMessages([...next, { role: "assistant", content: "" }]);
    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next })
      });
      if (!response.ok || !response.body) throw new Error("AI request failed. Check server configuration.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: answer }]);
      }
    } catch (error) {
      setMessages([...next, { role: "assistant", content: error instanceof Error ? error.message : "Something went wrong." }]);
    } finally {
      setBusy(false);
    }
  }

  return <section className="panel p-5 space-y-4">
    <div className="min-h-72 space-y-3">{messages.length === 0 && <p className="muted text-sm">Try: “Summarize the key things a support team should monitor in a SaaS dashboard.”</p>}
      {messages.map((m, i) => <div key={i} className={`max-w-[90%] rounded-xl p-3 text-sm whitespace-pre-wrap ${m.role === "user" ? "ml-auto bg-indigo-600 text-white" : "bg-slate-100"}`}><strong className="block mb-1 text-xs opacity-70">{m.role === "user" ? "You" : "Copilot"}</strong>{m.content || (busy ? "Thinking…" : "")}</div>)}
    </div>
    <form onSubmit={sendMessage} className="flex gap-2"><input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask your copilot…" className="min-w-0 flex-1 rounded-lg border p-3" /><button disabled={busy} className="rounded-lg bg-indigo-600 px-5 text-white disabled:opacity-50">Send</button></form>
  </section>;
}
