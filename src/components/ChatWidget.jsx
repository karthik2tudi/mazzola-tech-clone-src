import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "agent", text: "Hi there! 👋 We are here to assist you. Feel free to reach out!" },
  ]);
  const [val, setVal] = useState("");

  const send = () => {
    if (!val.trim()) return;
    setMsgs([...msgs, { from: "me", text: val }]);
    setVal("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "agent", text: "Thanks! An agent will reply in under 5 minutes." }]);
    }, 900);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div className="mb-3 w-80 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 bg-slate-900/95 backdrop-blur-xl">
          <div className="px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-between">
            <div>
              <div className="text-white font-bold text-sm">Agent — Customer Service</div>
              <div className="text-white/80 text-xs">Typically responds in under 5 min</div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/90 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto p-4 space-y-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-2xl max-w-[80%] text-sm ${
                  m.from === "me"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white"
                    : "bg-white/5 text-slate-200 border border-white/10"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-white/10 flex items-center gap-2">
            <input
              value={val}
              onChange={(e) => setVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              className="flex-1 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-full px-4 py-2 text-sm text-white placeholder:text-slate-500 outline-none"
            />
            <button onClick={send} className="h-9 w-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white hover:scale-105 transition-transform">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:shadow-xl hover:shadow-sky-500/40 transition-all text-white font-semibold text-sm"
      >
        <MessageCircle className="w-5 h-5" />
        <span>Chat with us</span>
      </button>
    </div>
  );
}
