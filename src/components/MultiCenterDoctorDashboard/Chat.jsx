import { useParams, Link } from "react-router-dom";
import { useState } from "react";

export default function Chat() {
  const { id } = useParams();

  // Temporary chat messages
  const [messages, setMessages] = useState([
    { from: "patient", text: "Hello Doctor, I need help." },
    { from: "doctor", text: "Sure, tell me your issue." },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim().length === 0) return;
    setMessages([...messages, { from: "doctor", text: input }]);
    setInput("");
  };

  return (
    <div className="p-4 py-4">

      {/* Top Bar */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold text-primary mb-0">
          Chat with Patient (ID: {id})
        </h3>

        <Link to="/mdoctordashboard" className="btn btn-secondary">
          ⬅ Back
        </Link>
      </div>

      <div
        className="card shadow-lg"
        style={{ height: "80vh", display: "flex" }}
      >
        {/* Messages Area */}
        <div
          className="card-body p-3"
          style={{
            overflowY: "scroll",
            background: "#f7faff",
            flexGrow: 1,
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`d-flex mb-3 ${
                msg.from === "doctor" ? "justify-content-end" : "justify-content-start"
              }`}
            >
              <div
                className={`p-2 rounded-3 ${
                  msg.from === "doctor"
                    ? "bg-primary text-white"
                    : "bg-light border"
                }`}
                style={{ maxWidth: "70%" }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Box */}
        <div className="card-footer p-3 bg-white border-top">
          <div className="d-flex">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button className="btn btn-primary px-4" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
