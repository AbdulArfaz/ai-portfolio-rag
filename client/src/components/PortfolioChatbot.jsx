import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  MessageCircle,
  LoaderCircle,
  Plus,
  Trash2,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const welcomeMessage = {
  role: "assistant",
  content:
    "Hey there! 👋 I'm Arfaz AI Assistant. Ask me anything about Abdul's projects, technical skills, education, or experience.",
  sources: [],
};

const suggestedQuestions = [
  "Tell me about Abdul",
  "What projects has he built?",
  "What are his technical skills?",
  "Tell me about his AI experience",
];

const markdownComponents = {
  p: ({ children }) => (
    <p className="mb-2 last:mb-0">{children}</p>
  ),

  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),

  em: ({ children }) => (
    <em className="text-gray-200">{children}</em>
  ),

  ul: ({ children }) => (
    <ul className="my-2 list-disc space-y-1 pl-5 marker:text-blue-400">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="my-2 list-decimal space-y-1 pl-5 marker:text-blue-400">
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="pl-1">{children}</li>
  ),

  h1: ({ children }) => (
    <h1 className="mb-2 mt-3 text-lg font-bold text-white">{children}</h1>
  ),

  h2: ({ children }) => (
    <h2 className="mb-2 mt-3 text-base font-bold text-white">{children}</h2>
  ),

  h3: ({ children }) => (
    <h3 className="mb-2 mt-3 text-sm font-bold text-blue-300">{children}</h3>
  ),

  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition hover:text-blue-300"
    >
      {children}
    </a>
  ),

  code: ({ className, children }) => (
    <code
      className={`rounded bg-black/30 px-1.5 py-0.5 text-xs text-blue-300 ${
        className || ""
      }`}
    >
      {children}
    </code>
  ),

  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto rounded-lg border border-white/10 bg-[#111416] p-3 text-xs leading-6">
      {children}
    </pre>
  ),

  blockquote: ({ children }) => (
    <blockquote className="my-2 border-l-2 border-blue-400/60 pl-3 text-gray-400">
      {children}
    </blockquote>
  ),

  hr: () => <hr className="my-3 border-white/10" />,
};

const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);

  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll only the chatbot messages container
  useEffect(() => {
    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Reset conversation
  const resetChat = () => {
    setMessages([welcomeMessage]);
    setInput("");
    setShowResetConfirm(false);
  };

  // Send message to backend
  const sendMessage = async (question) => {
    const query = question.trim();

    if (!query || loading) return;

    setInput("");

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: query,
        sources: [],
      },
    ]);

    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/chat`, {
        query,
      });

      const result = response.data?.data;

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            result?.answer ||
            "Sorry, I couldn't generate a response. Please try again.",
          sources: result?.sources || [],
        },
      ]);
    } catch (error) {
      console.error("Portfolio chatbot error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting to my AI service right now. Please try again in a moment.",
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <>
   
      <motion.button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-100 flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/30 bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-[0_0_35px_rgba(59,130,246,0.35)] transition-shadow hover:shadow-[0_0_45px_rgba(59,130,246,0.55)]"
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={27} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
            >
              <MessageCircle size={27} />
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[#0c0c0e] bg-green-400" />
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 left-1/2 z-100 flex h-[min(780px,calc(100dvh-120px))] w-[min(560px,calc(100vw-24px))] -translate-x-1/2 flex-col overflow-hidden overscroll-none rounded-2xl border border-white/10 bg-[#151719] shadow-[0_20px_80px_rgba(0,0,0,0.65)] sm:bottom-6 sm:h-[min(780px,calc(100dvh-48px))]"
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden border-b border-white/10 bg-[#1c2024] px-5 py-5">
              <div className="absolute -right-10 -top-16 h-36 w-36 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-linear-to-br from-blue-500/20 to-indigo-500/20 text-blue-400">
                    <Bot size={26} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Arfaz AI Assistant
                    </h3>

                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      <span className="text-xs text-gray-400">
                        Portfolio AI Assistant
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm(true)}
                    disabled={loading || messages.length === 1}
                    title="Start a new conversation"
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={15} />
                    <span className="hidden sm:inline">New Chat</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                    aria-label="Close chat"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>

           
            <div
              ref={messagesContainerRef}
              className="min-h-0 flex-1 space-y-6 overflow-x-hidden overflow-y-auto overscroll-contain px-5 py-6 scrollbar-thin [scrollbar-color:#374151_transparent]"
            >
              <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[2px] text-gray-600">
                <Sparkles size={13} />
                Powered by AI & RAG
              </div>

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                      <Bot size={19} />
                    </div>
                  )}

                  <div className="max-w-[85%] min-w-0">
                    <div
                      className={`rounded-2xl px-4 py-3.5 text-sm leading-7 ${
                        message.role === "user"
                          ? "rounded-br-sm bg-blue-600 text-white"
                          : "rounded-bl-sm border border-white/10 bg-[#222629] text-gray-200"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <div className="wrap-break-word">
                          <ReactMarkdown components={markdownComponents}>
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap wrap-break-word">
                          {message.content}
                        </p>
                      )}
                    </div>

                    {message.sources?.length > 0 && (
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {message.sources.map((source, sourceIndex) => (
                          <span
                            key={sourceIndex}
                            className="rounded-full border border-blue-400/20 bg-blue-400/5 px-3 py-1.5 text-[10px] capitalize text-blue-300"
                          >
                            {source}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <Bot size={19} />
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-white/10 bg-[#222629] px-5 py-4">
                    <LoaderCircle
                      size={17}
                      className="animate-spin text-blue-400"
                    />
                    <span className="text-sm text-gray-400">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

   
            {messages.length === 1 && !loading && (
              <div className="shrink-0 border-t border-white/5 px-5 py-4">
                <p className="mb-3 text-[11px] font-medium tracking-wide text-gray-500">
                  TRY ASKING
                </p>

                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="rounded-full border border-white/10 bg-white/3 px-3.5 py-2.5 text-xs text-gray-300 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-300"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

          
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-white/10 bg-[#191d20] p-4"
            >
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#24292d] px-4 py-3 transition focus-within:border-blue-400/50">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask me anything about Abdul..."
                  disabled={loading}
                  className="min-w-0 flex-1 bg-transparent py-1 text-sm text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={17} />
                </button>
              </div>

              <p className="mt-3 text-center text-[10px] text-gray-600">
                AI-generated responses based on Abdul's portfolio
              </p>
            </form>

        
            <AnimatePresence>
              {showResetConfirm && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-black/65 p-5 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 10 }}
                    className="w-full max-w-85 rounded-2xl border border-white/10 bg-[#202426] p-6 shadow-2xl"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                      <Trash2 size={23} />
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      Start a new conversation?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Your current chat messages will be cleared. This action
                      cannot be undone.
                    </p>

                    <div className="mt-6 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setShowResetConfirm(false)}
                        className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={resetChat}
                        className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-400"
                      >
                        New Chat
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioChatbot;