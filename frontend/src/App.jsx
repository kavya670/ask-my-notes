
import { useState, useRef, useEffect } from "react";
import "./App.css";
import Voice from "./Voice";

const API = "http://localhost:8000";

const suggestions = [
  "Summarize the important topics",
  "Explain a concept in simple words",
  "What are the main points in my notes?",
];

function showSources(sources = []) {
  const names = sources.map((s) => `${s.source} p.${s.page}`);
  return [...new Set(names)].join(" · ");
}

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [agentMode, setAgentMode] = useState(false);

  const [uploadName, setUploadName] = useState("");
  const [error, setError] = useState("");

  const fileInput = useRef(null);
  const chatEnd = useRef(null);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function addMessage(msg) {
    setMessages((old) => [...old, msg]);
  }

  // Ask a question
  async function askQuestion(textToAsk = question) {
    if (!textToAsk.trim() || loading) return;

    const myQuestion = textToAsk;
    addMessage({ role: "user", text: myQuestion });
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/${agentMode ? "agent" : "ask"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: myQuestion }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();

      addMessage({
        role: "bot",
        text: data.answer,
        sources: data.sources,
        steps: data.steps,
      });
    } catch {
      addMessage({
        role: "bot",
        text: "I couldn't connect to the backend. Please check whether your server is running.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Upload a PDF
  async function uploadPdf(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a PDF file.");
      return;
    }

    const form = new FormData();
    form.append("file", file);

    setUploadName(file.name);
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/upload`, {
        method: "POST",
        body: form,
      });

      if (!res.ok) throw new Error("Upload error");

      const data = await res.json();
      addMessage({ role: "bot", text: data.message });
    } catch {
      setError("PDF upload failed. Check your backend and try again.");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  }

  // Start a new conversation
  function newChat() {
    setMessages([]);
    setQuestion("");
    setError("");
    setUploadName("");
  }

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>Ask My Notes</h2>
            <span>AI Study Assistant</span>
          </div>
        </div>

        <button className="new-chat-btn" onClick={newChat}>
          <span>＋</span> New Chat
        </button>

        <div className="sidebar-section">
          <p className="side-label">WORKSPACE</p>
          <div className="side-item active">
            <span>◈</span> Chat with Notes
          </div>
          <div className="side-item">
            <span>▤</span> PDF Knowledge Base
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">S</div>
            <div>
              <strong>My Workspace</strong>
              <small>Personal study space</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="main-area">

        <header className="topbar">
          <div>
            <span className="topbar-label">YOUR AI WORKSPACE</span>
            <h3>Chat with your documents</h3>
          </div>

          <div className="top">
            <label className="mode">
              <input
                type="checkbox"
                checked={agentMode}
                onChange={(e) => setAgentMode(e.target.checked)}
              />
              🤖 Agent mode
            </label>
          </div>

          <div className="topbar-badge">
            <span className="status-dot"></span>
            AI Assistant
          </div>
        </header>

        {/* CHAT AREA */}
        <section className="chat-area">

          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon">✦</div>
              <p className="welcome-tag">YOUR PERSONAL AI STUDY PARTNER</p>
              <h1>
                What would you like
                <br />
                to <span>learn today?</span>
              </h1>
              <p className="welcome-description">
                Ask questions, understand difficult concepts, and explore
                your study materials with the help of AI.
              </p>

              <div className="suggestion-heading">
                <span>✧</span> TRY ASKING
              </div>

              <div className="suggestion-grid">
                {suggestions.map((item, index) => (
                  <button
                    className="suggestion-card"
                    key={index}
                    onClick={() => askQuestion(item)}
                    disabled={loading}
                  >
                    <span className="suggestion-arrow">↗</span>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((m, i) => (
                <div className={`message-row ${m.role}`} key={i}>
                  <div className={`message-avatar ${m.role}`}>
                    {m.role === "bot" ? "✦" : "S"}
                  </div>

                  <div className="message-content">
                    <span className="message-name">
                      {m.role === "bot" ? "AI Assistant" : "You"}
                    </span>

                    <div className={`message-bubble ${m.role}`}>
                      <p>{m.text}</p>

                      {m.sources && (
                        <small>📄 {showSources(m.sources)}</small>
                      )}

                      {m.steps?.length > 0 && (
                        <small>🛠 {m.steps.join(" → ")}</small>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="message-row bot">
                  <div className="message-avatar bot">✦</div>
                  <div className="message-content">
                    <span className="message-name">AI Assistant</span>
                    <div className="message-bubble bot typing">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={chatEnd}></div>
            </div>
          )}

        </section>

        {/* ERROR MESSAGE */}
        {error && <div className="error-message">{error}</div>}

        {/* INPUT AREA */}
        <div className="input-section">

          {uploadName && (
            <div className="file-indicator">
              📄 {uploadName}
            </div>
          )}

          <div className="ask-box">
            <label className="upload-btn">
              <span>＋</span> Attach PDF
              <input
                ref={fileInput}
                type="file"
                accept=".pdf,application/pdf"
                hidden
                onChange={uploadPdf}
                disabled={loading}
              />
            </label>

            <input
              className="question-input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && askQuestion()
              }
              placeholder="Ask anything about your notes..."
              disabled={loading}
            />

            <button
              className="send-btn"
              onClick={() => askQuestion()}
              disabled={loading || !question.trim()}
            >
              ↑
            </button>

            {/* VOICE ASSISTANT */}
            <Voice />

          </div>

          <p className="input-footer">
            ✦ AI answers are based on the documents available to your app.
          </p>
        </div>

      </main>
    </div>
  );
}

export default App;
