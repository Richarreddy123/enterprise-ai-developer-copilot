import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [filename, setFilename] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const uploadFile = async () => {
    if (!file) {
      alert("Please choose a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/upload", formData);
      setFilename(res.data.filename);

      setMessages((prev) => [
        ...prev,
        {
          role: "system",
          text: `Uploaded file: ${res.data.filename}`,
        },
      ]);
    } catch (error) {
      alert("Upload failed");
    }
  };

  const ingestFile = async () => {
    if (!filename) {
      alert("Please upload a file first");
      return;
    }

    try {
      await axios.post(`http://127.0.0.1:8000/ingest/${filename}`);

      setMessages((prev) => [
        ...prev,
        {
          role: "system",
          text: `Ingested file: ${filename}`,
        },
      ]);
    } catch (error) {
      alert("Ingest failed");
    }
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question,
      },
    ]);

    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/ask", {
        question,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: res.data.answer,
        },
      ]);

      setQuestion("");
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setQuestion("");
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Enterprise AI Developer Copilot</h1>
        <p>Upload project files and ask AI questions about the codebase.</p>

        <div className="section">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />

          <button onClick={uploadFile}>Upload File</button>
          <button onClick={ingestFile}>Ingest File</button>
          <button onClick={clearChat}>Clear Chat</button>
        </div>

        <div className="chatBox">
          {messages.length === 0 && (
            <p className="empty">Upload a file and start asking questions...</p>
          )}

          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <strong>
                {msg.role === "user"
                  ? "You"
                  : msg.role === "ai"
                  ? "AI Copilot"
                  : "System"}
              </strong>
              <p>{msg.text}</p>
            </div>
          ))}

          {loading && (
            <div className="message ai">
              <strong>AI Copilot</strong>
              <p>Thinking...</p>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        <div className="inputRow">
          <input
            className="question"
            type="text"
            placeholder="Ask about authentication, Kafka, Redis..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askQuestion();
              }
            }}
          />

          <button onClick={askQuestion}>Ask AI</button>
        </div>
      </div>
    </div>
  );
}

export default App;