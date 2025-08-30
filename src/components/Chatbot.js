
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([]); // Stores messages
  const [input, setInput] = useState(""); // Input field state
  const [isOpen, setIsOpen] = useState(false); // State to control chatbot visibility
  const [isLoading, setIsLoading] = useState(false); // State for loading spinner
  const messagesEndRef = useRef(null); // Reference to scroll to the bottom

  // Scroll to the bottom whenever messages are updated
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Toggle chatbot visibility
  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  // Handle sending message
  const handleSend = async () => {
    if (input.trim()) {
      const newMessage = { text: input, user: "user" };
      setMessages((prevMessages) => [...prevMessages, newMessage]);

      setInput(""); // Clear the input field
      setIsLoading(true); // Show loading spinner

      try {
        // Send the user message to the backend and handle the response
        const result = await axios.post("https://4042-34-16-248-246.ngrok-free.app/query", { query: input });
        const botMessage = { text: result.data.answer, user: "bot" };
        setMessages((prevMessages) => [...prevMessages, botMessage]);
      } catch (error) {
        console.error("Error querying the backend:", error);
        const errorMessage = { text: "Error querying the backend. Please check the console for more details.", user: "bot" };
        setMessages((prevMessages) => [...prevMessages, errorMessage]);
      } finally {
        setIsLoading(false); // Hide loading spinner after response
      }
    }
  };

  return (
    <div className="chatbot-container">
      {/* Button to toggle chatbot */}
      <div className="help-me-btn" onClick={toggleChatbot}>
        CareBot
      </div>

      {/* Chatbot UI */}
      {isOpen && (
        <div className="chatbot">
          {/* Messages Display */}
          <div className="messages">
            {messages.map((msg, index) => (
              <div key={index} className={msg.user}>
                <p>{msg.text}</p>
              </div>
            ))}

            {/* Loading Spinner */}
            {isLoading && (
              <div className="loading">
                <div className="loading-spinner"></div>
              </div>
            )}

            {/* Scroll to the bottom */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Field and Send Button */}
          <div className="input-container">
          <input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Ask me about any medicine"
  style={{
    width: "calc(100% - 60px)", // Adjust width dynamically
    padding: "6px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px", // Optional: Adjust text size
  }}
/>

            <button onClick={handleSend} >Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
