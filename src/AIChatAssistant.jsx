import React, { useState } from 'react';
import './AIChatAssistant.css';
import { TbRobot } from 'react-icons/tb';

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Initialize neural link. What do you want to explore?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const prompts = [
    "Show me an AI project",
    "What have you built for startups?",
    "What's your core skill?"
  ];

  const handlePrompt = (prompt) => {
    setMessages(prev => [...prev, { sender: 'user', text: prompt }]);
    setIsTyping(true);
    
    setTimeout(() => {
      let reply = '';
      if (prompt === "Show me an AI project") {
        reply = "Check out my Student Class Performance Dashboard in the WORK section to see AI-driven trend analysis.";
      } else if (prompt === "What have you built for startups?") {
        reply = "I've built a comprehensive Education Lead Analysis Dashboard which is perfect for driving startup growth metrics.";
      } else {
        reply = "My core expertise lies in Data Analytics, Python, Power BI, and bringing machine learning models to life.";
      }
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="ai-chat-assistant">
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <span>AI SYSTEM PROTOCOL v2.1</span>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="ai-chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-message ${m.sender}`}>
                {m.text}
              </div>
            ))}
            {isTyping && <div className="ai-message ai flicker">Processing...</div>}
          </div>
          <div className="ai-chat-prompts">
            {prompts.map((p, i) => (
              <button key={i} onClick={() => handlePrompt(p)} className="ai-prompt-btn">
                &gt; {p}
              </button>
            ))}
          </div>
        </div>
      )}
      <button className="ai-chat-trigger" onClick={() => setIsOpen(!isOpen)}>
        <TbRobot size={28} color="#ff3333" />
      </button>
    </div>
  );
}
