import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  User,
  Send,
  Sparkles,
  Trash2,
  Copy,
  Check,
  Loader2,
  Search,
  Globe,
  AlertCircle,
  History,
  X,
} from "lucide-react";

const SUGGESTED_PROMPTS = [
  {
    icon: Search,
    title: "Deep Research",
    prompt: "Compare LangGraph vs CrewAI for multi-agent workflows in 2026.",
  },
  {
    icon: Globe,
    title: "Latest Tech",
    prompt: "What are the key breakthroughs in open-weight LLMs recently?",
  },
  {
    icon: Sparkles,
    title: "Architecture",
    prompt: "Explain how a Deep Research Agent plans, searches, and synthesizes answers.",
  },
];

function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const isError = message.isError;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`flex gap-3.5 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
            isError
              ? "border-red-500/30 bg-red-500/10 text-red-400"
              : "border-violet-500/30 bg-violet-500/15 text-violet-300"
          }`}
        >
          {isError ? <AlertCircle className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>
      )}

      <div
        className={`group relative max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[75%] ${
          isUser
            ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
            : isError
            ? "border border-red-500/30 bg-red-950/30 text-red-200"
            : "border border-zinc-800 bg-zinc-900/90 text-zinc-100"
        }`}
      >
        {isUser || isError ? (
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
        ) : (
          <div className="markdown-body space-y-2.5 break-words text-zinc-100">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="mt-3 mb-1.5 text-lg font-bold text-white first:mt-0">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mt-3 mb-1.5 text-base font-semibold text-white first:mt-0">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mt-2.5 mb-1 text-sm font-semibold text-violet-200 first:mt-0">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="leading-relaxed text-zinc-200 last:mb-0">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="my-1.5 list-disc space-y-1 pl-5 text-zinc-200">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="my-1.5 list-decimal space-y-1 pl-5 text-zinc-200">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-violet-400 underline decoration-violet-400/40 underline-offset-2 transition hover:text-violet-300"
                  >
                    {children}
                  </a>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-2 border-l-2 border-violet-500/60 bg-zinc-800/40 py-1 pl-3 italic text-zinc-300">
                    {children}
                  </blockquote>
                ),
                code: ({ className, children, ...props }) => {
                  const isBlock = Boolean(className);
                  return isBlock ? (
                    <pre className="my-2 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-200">
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  ) : (
                    <code
                      className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-violet-200"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                table: ({ children }) => (
                  <div className="my-2 overflow-x-auto rounded-lg border border-zinc-800">
                    <table className="w-full border-collapse text-left text-xs">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-zinc-800/70 text-zinc-200">{children}</thead>
                ),
                th: ({ children }) => (
                  <th className="border-b border-zinc-800 px-3 py-2 font-semibold">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-zinc-800/60 px-3 py-2 text-zinc-300">
                    {children}
                  </td>
                ),
                hr: () => <hr className="my-3 border-zinc-800" />,
                img: ({ src, alt }) => (
                  <a
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="my-2 block overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                  >
                    <img
                      src={src}
                      alt={alt || "Generated image"}
                      loading="lazy"
                      className="max-h-80 w-full object-contain transition hover:opacity-95"
                    />
                  </a>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        <div
          className={`mt-1.5 flex items-center gap-2 text-[11px] ${
            isUser ? "justify-end text-violet-200/80" : "justify-between text-zinc-500"
          }`}
        >
          <span>{message.timestamp}</span>
          {!isUser && !isError && (
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-zinc-400 opacity-0 transition hover:bg-zinc-800 hover:text-zinc-200 group-hover:opacity-100"
              title="Copy response"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800 text-zinc-200">
          <User className="h-4 w-4" />
        </div>
      )}
    </motion.div>
  );
}

const STORAGE_KEY = "deep_research_chat_history";
const SEARCH_HISTORY_KEY = "deep_research_search_history";

export default function App() {
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(SEARCH_HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState("checking"); // checking | online | offline
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // useEffect(() => {
  //   const checkHealth = async () => {
  //     try {
  //       const res = await fetch("/health");
  //       if (res.ok) {
  //         setBackendStatus("online");
  //       } else {
  //         setBackendStatus("offline");
  //       }
  //     } catch {
  //       setBackendStatus("offline");
  //     }
  //   };
  //   checkHealth();
  // }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(searchHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [searchHistory]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const formatTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query || isLoading) return;

    const userMsg = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setSearchHistory((prev) => [
      { id: userMsg.id, query, timestamp: userMsg.timestamp },
      ...prev.filter((item) => item.query !== query),
    ]);
    if (!textOverride) setInput("");
    setIsLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/chat";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      const data = await res.json();
      const replyText =
        typeof data?.response === "string"
          ? data.response
          : JSON.stringify(data?.response ?? "No response received.", null, 2);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: replyText,
          timestamp: formatTime(),
        },
      ]);
      setBackendStatus("online");
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `Could not reach the Deep Research Agent backend. Please make sure the backend server is running and VITE_API_URL is configured.\n\nDetails: ${err.message}`,
          timestamp: formatTime(),
          isError: true,
        },
      ]);
      setBackendStatus("offline");
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    textareaRef.current?.focus();
  };

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-100">
      {/* Ambient Animated Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -35, 25, 0],
            y: [0, 30, -25, 0],
            scale: [1, 0.92, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-zinc-100">
                Deep Research Agent
              </h1>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      backendStatus === "online"
                        ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
                        : backendStatus === "offline"
                        ? "bg-red-400"
                        : "animate-pulse bg-amber-400"
                    }`}
                  />
                  {backendStatus === "online"
                    ? "Agent Online"
                    : backendStatus === "offline"
                    ? "Backend Offline"
                    : "Connecting..."}
                </span>
                <span className="text-zinc-600">•</span>
                <span></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowHistory((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              <History className="h-3.5 w-3.5" />
              History
              {searchHistory.length > 0 && (
                <span className="rounded-full bg-violet-500/20 px-1.5 py-0.5 text-[10px] text-violet-300">
                  {searchHistory.length}
                </span>
              )}
            </motion.button>

            {messages.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={clearChat}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear Chat
              </motion.button>
            )}
          </div>
        </div>
      </header>

      {/* History Drawer */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 z-20 bg-black/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 z-30 flex h-full w-80 max-w-[85vw] flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <History className="h-4 w-4 text-violet-400" />
                  Search History
                </div>
                <div className="flex items-center gap-1.5">
                  {searchHistory.length > 0 && (
                    <button
                      onClick={() => setSearchHistory([])}
                      className="rounded-md px-2 py-1 text-xs text-zinc-400 transition hover:bg-zinc-800 hover:text-red-400"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={() => setShowHistory(false)}
                    className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
                    aria-label="Close history"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                {searchHistory.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center text-xs text-zinc-500">
                    <History className="mb-2 h-6 w-6 text-zinc-700" />
                    No search history yet.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {searchHistory.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setShowHistory(false);
                          sendMessage(item.query);
                        }}
                        className="w-full rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3 text-left transition hover:border-violet-500/40 hover:bg-zinc-900"
                      >
                        <div className="line-clamp-2 text-xs font-medium text-zinc-200">
                          {item.query}
                        </div>
                        <div className="mt-1 text-[10px] text-zinc-500">
                          {item.timestamp}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-5">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center justify-center py-12 text-center sm:py-20"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/15 text-violet-300 shadow-[0_0_30px_rgba(139,92,246,0.25)]"
              >
                <Bot className="h-8 w-8" />
              </motion.div>
              <h2 className="bg-gradient-to-r from-white via-violet-200 to-indigo-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                What would you like to research?
              </h2>
              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Ask any complex question. The LangGraph agent will search, analyze,
                and synthesize a comprehensive answer.
              </p>

              <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
                {SUGGESTED_PROMPTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.06 }}
                      whileHover={{ y: -2, borderColor: "rgba(139, 92, 246, 0.5)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => sendMessage(item.prompt)}
                      className="flex flex-col items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left transition hover:bg-zinc-900"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="text-xs font-semibold text-zinc-200">
                        {item.title}
                      </div>
                      <div className="line-clamp-2 text-xs text-zinc-400">
                        {item.prompt}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
            </AnimatePresence>
          )}

          {/* Typing / Researching Indicator */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center gap-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 px-4 py-3 text-sm text-zinc-300">
                  <span>Researching &amp; synthesizing</span>
                  <span className="flex gap-1">
                    <motion.span
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}
                      className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    />
                    <motion.span
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
                      className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    />
                    <motion.span
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
                      className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    />
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950/90 px-4 py-4 backdrop-blur-md sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative flex items-end gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-2 shadow-lg focus-within:border-violet-500/60 focus-within:ring-1 focus-within:ring-violet-500/30">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask the Deep Research Agent anything..."
              disabled={isLoading}
              className="max-h-36 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none disabled:opacity-60"
            />
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/20 transition hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </motion.button>
          </div>
          <div className="mt-2 flex flex-col items-center justify-between gap-1 text-[11px] text-zinc-500 sm:flex-row">
            <p>
              Press <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">Enter</kbd> to send,{" "}
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">Shift + Enter</kbd> for new line
            </p>
            <p className="text-zinc-400">
              Built by <span className="font-medium text-violet-300">Sakshi Chaunde</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
