
"use client";

import { useState } from "react";
import {
  FiMessageCircle,
  FiX,
  FiSend,
  FiCpu,
} from "react-icons/fi";

type ChatMessage = {
  role: "assistant" | "user";
  text: string;
};

function getReply(question: string): string {
  const q = question.toLowerCase().trim();

  if (/^(hello|hi|hey|namaste)\b/.test(q)) {
    return "Hi! 👋 I'm Alok's portfolio assistant. You can ask me about his introduction, skills, projects, or AI experience.";
  }

  if (
    q.includes("who is alok") ||
    q.includes("about alok") ||
    q.includes("tell me about alok") ||
    q.includes("introduction")
  ) {
    return "Alok Mishra is a B.Tech Computer Science and Engineering student interested in Artificial Intelligence, Robotics, IoT, software development, and technology-driven innovation.";
  }

  if (
    q.includes("skill") ||
    q.includes("technology") ||
    q.includes("tech stack")
  ) {
    return "Alok's areas of interest include Artificial Intelligence, Robotics, IoT, frontend development, and SQL.";
  }

  if (
    q.includes("project") ||
    q.includes("built") ||
    q.includes("robotic hand") ||
    q.includes("medifly") ||
    q.includes("yojna connect") ||
    q.includes("pcb x")
  ) {
    return "Alok's projects include a Wireless Gesture-Controlled Robotic Hand, MediFly, Yojna Connect, an obstacle-detection robot, smart home automation, a line follower robot, and PCB X. He has also explored research on Galleria mellonella for plastic degradation and ethanol production.";
  }

  if (
    q.includes("1m1b") ||
    q.includes("ai coach") ||
    q.includes("upsdm") ||
    q.includes("experience")
  ) {
    return "Alok has worked as an AI Coach with 1M1B and conducted AI awareness sessions at a UPSDM offline centre in Kushinagar, Uttar Pradesh.";
  }

  if (
    q.includes("research") ||
    q.includes("paper") ||
    q.includes("galleria") ||
    q.includes("plastic degradation")
  ) {
    return "Alok's research interests include machine learning and big data, deep learning for IoT security, and Galleria mellonella for plastic degradation and ethanol production. Contact Alok for paper links and publication details.";
  }

  if (
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("curriculum vitae")
  ) {
    return "You can download Alok's resume using the Download Resume button on this portfolio.";
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("connect")
  ) {
    return "You can use the Let's Connect button or the Contact section on this portfolio to reach out to Alok.";
  }

  if (q.includes("thank")) {
    return "You're welcome! 😊 Feel free to ask about Alok's skills, projects, research, or experience.";
  }

  return "I don't have a verified answer for that question yet. Try asking about Alok's introduction, skills, projects, research, AI Coach experience, or resume.";
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! 👋 I'm Alok's portfolio assistant. Ask me about his skills, projects, research, or AI experience.",
    },
  ]);

  function sendMessage(text = message) {
    const question = text.trim();

    if (!question) return;

    const reply = getReply(question);

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
      { role: "assistant", text: reply },
    ]);

    setMessage("");
  }

  return (
    <>
      {/* Floating Assistant Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition hover:scale-110 hover:bg-blue-500"
      >
        {isOpen ? <FiX size={24} /> : <FiMessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120] text-white shadow-2xl shadow-black/40">

          {/* Header */}
          <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
              <FiCpu size={22} />
            </div>

            <div className="flex-1">
              <h2 className="font-semibold">Ask Alok&apos;s AI</h2>
              <p className="mt-1 text-xs text-gray-400">
                Profile Assistant · Free
              </p>
            </div>

            <span
              className="h-2.5 w-2.5 rounded-full bg-green-400"
              aria-label="Available"
            />
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={`${index}-${item.role}`}
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 ${
                  item.role === "user"
                    ? "ml-auto rounded-tr-sm bg-blue-600 text-white"
                    : "rounded-tl-sm bg-white/[0.06] text-gray-200"
                }`}
              >
                {item.text}
              </div>
            ))}

            {/* Suggested Questions */}
            <div className="flex flex-wrap gap-2">
              {[
                "Tell me about Alok",
                "His projects",
                "AI experience",
              ].map((question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-blue-500 hover:bg-blue-500/10 hover:text-white"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-white/[0.03] p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask something about Alok..."
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiSend size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
