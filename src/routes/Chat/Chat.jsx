import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "user",
      content: "Summarize the attached screenshot for me.",
      imageUrl: null,
    },
    {
      id: 2,
      role: "assistant",
      content: "The screenshot shows a dashboard with three metric cards",
      streaming: true,
    },
  ]);
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim()) return;
    // TODO: replace with real call into useChatStream once the backend
    // SSE endpoint exists. For now this just proves the UI updates.
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", content: input, imageUrl: null },
    ]);
    setInput("");
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>DocChat</div>
        <div style={styles.avatar}>JD</div>
      </header>

      <main style={styles.messageList}>
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </main>

      <footer style={styles.inputBar}>
        <button style={styles.iconButton} aria-label="Attach image">
          📎
        </button>
        <input
          style={styles.textInput}
          placeholder="Message DocChat"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          style={styles.sendButton}
          aria-label="Send message"
          onClick={handleSend}
        >
          ↑
        </button>
      </footer>
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <div
      style={{
        ...styles.bubbleWrap,
        alignSelf: isUser ? "flex-end" : "flex-start",
      }}
    >
      <div style={isUser ? styles.userBubble : styles.assistantBubble}>
        <p style={{ margin: 0 }}>{message.content}</p>
        {message.imageUrl && <div style={styles.imagePreview} />}
      </div>
      {message.streaming && <p style={styles.streamingLabel}>Streaming…</p>}
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "sans-serif",
    maxWidth: 720,
    margin: "0 auto",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.75rem 1rem",
    borderBottom: "1px solid #eee",
  },
  brand: { fontWeight: 600, fontSize: 14 },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "#eee",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
  },
  messageList: {
    flex: 1,
    overflowY: "auto",
    padding: "1.25rem 1rem",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  bubbleWrap: { display: "flex", flexDirection: "column", maxWidth: "75%" },
  userBubble: {
    background: "#f4f4f4",
    borderRadius: 12,
    padding: "10px 14px",
    fontSize: 14,
  },
  assistantBubble: { fontSize: 14, lineHeight: 1.6 },
  imagePreview: {
    marginTop: 8,
    width: 90,
    height: 60,
    borderRadius: 6,
    background: "#fafafa",
    border: "1px solid #eee",
  },
  streamingLabel: { fontSize: 12, color: "#999", margin: "6px 0 0" },
  inputBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "0.75rem 1rem",
    borderTop: "1px solid #eee",
  },
  iconButton: {
    border: "none",
    background: "transparent",
    fontSize: 16,
    cursor: "pointer",
  },
  textInput: {
    flex: 1,
    border: "none",
    outline: "none",
    height: 32,
    fontSize: 14,
  },
  sendButton: {
    border: "none",
    background: "#111",
    color: "#fff",
    borderRadius: "50%",
    width: 30,
    height: 30,
    cursor: "pointer",
  },
};
