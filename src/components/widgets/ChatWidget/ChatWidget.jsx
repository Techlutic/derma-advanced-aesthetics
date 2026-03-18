/**
 * ChatWidget Component
 * ====================
 * Floating chat bubble with expandable chat window
 * 
 * Features:
 * - Floating chat button
 * - Pulse animation when inactive
 * - Expand to chat window
 * - Welcome message
 * - Quick response options
 * - Typing indicator animation
 * - Minimize/close options
 * 
 * @component
 */

import React, { useState, useRef, useEffect } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './ChatWidget.css';

// Quick reply options
const quickReplies = [
  { id: 'booking', text: 'Book a consultation', icon: '📅' },
  { id: 'pricing', text: 'View pricing', icon: '💰' },
  { id: 'treatments', text: 'Treatment info', icon: '✨' },
  { id: 'contact', text: 'Contact details', icon: '📞' },
];

// Initial bot message
const welcomeMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi there! 👋 I'm here to help you with any questions about our treatments. How can I assist you today?",
  timestamp: new Date(),
};

const ChatWidget = ({
  position = 'bottom-right', // bottom-right, bottom-left
  initialDelay = 3000, // Delay before showing pulse
  teamName = 'Derma Team',
  teamImage = null,
  onMessage = null,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPulse, setShowPulse] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Show pulse animation after delay
  useEffect(() => {
    if (!isOpen && !prefersReducedMotion) {
      const timer = setTimeout(() => {
        setShowPulse(true);
      }, initialDelay);

      return () => clearTimeout(timer);
    }
  }, [isOpen, initialDelay, prefersReducedMotion]);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, isMinimized]);

  // Toggle chat open/close
  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
    setUnreadCount(0);
    setShowPulse(false);
  };

  // Minimize chat
  const minimizeChat = () => {
    setIsMinimized(true);
  };

  // Close chat
  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  // Simulate bot response
  const simulateBotResponse = (userMessage) => {
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      setIsTyping(false);

      let responseText = "Thank you for your message! Our team will get back to you shortly. In the meantime, feel free to browse our website or call us directly.";

      // Simple response logic
      if (userMessage.toLowerCase().includes('book') || userMessage.toLowerCase().includes('appointment')) {
        responseText = "I'd be happy to help you book an appointment! You can book directly through our online system or call us at +44 123 456 7890. Would you prefer a video consultation or in-clinic visit?";
      } else if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('cost')) {
        responseText = "Our treatments start from £95 for facials and £195 for injectables. For a detailed price list, please visit our Pricing page or book a free consultation where we can discuss your specific needs and provide an accurate quote.";
      } else if (userMessage.toLowerCase().includes('treatment') || userMessage.toLowerCase().includes('service')) {
        responseText = "We offer a wide range of treatments including Anti-Wrinkle Injections, Dermal Fillers, Lip Enhancement, HydraFacials, and more. Which treatment are you interested in learning more about?";
      }

      const botMessage = {
        id: Date.now(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);

      if (!isOpen || isMinimized) {
        setUnreadCount((prev) => prev + 1);
      }
    }, 1500 + Math.random() * 1000);
  };

  // Send message
  const sendMessage = (text = inputValue) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    if (onMessage) {
      onMessage(userMessage);
    }

    // Simulate bot response
    simulateBotResponse(text);
  };

  // Handle quick reply
  const handleQuickReply = (reply) => {
    sendMessage(reply.text);
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format timestamp
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`chat-widget chat-widget--${position}`}>
      {/* Chat Window */}
      {isOpen && (
        <div className={`chat-widget__window ${isMinimized ? 'chat-widget__window--minimized' : ''}`}>
          {/* Header */}
          <div className="chat-widget__header">
            <div className="chat-widget__header-info">
              <div className="chat-widget__avatar">
                {teamImage ? (
                  <img src={teamImage} alt={teamName} />
                ) : (
                  <span>D</span>
                )}
                <span className="chat-widget__status-dot" />
              </div>
              <div className="chat-widget__header-text">
                <h4>{teamName}</h4>
                <p>Usually replies instantly</p>
              </div>
            </div>
            <div className="chat-widget__header-actions">
              <button
                className="chat-widget__header-btn"
                onClick={minimizeChat}
                aria-label="Minimize chat"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <button
                className="chat-widget__header-btn"
                onClick={closeChat}
                aria-label="Close chat"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
                  <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="chat-widget__messages">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`chat-widget__message chat-widget__message--${message.sender}`}
                  >
                    <div className="chat-widget__message-bubble">
                      <p>{message.text}</p>
                    </div>
                    <span className="chat-widget__message-time">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="chat-widget__message chat-widget__message--bot">
                    <div className="chat-widget__typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies */}
              {messages.length === 1 && (
                <div className="chat-widget__quick-replies">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply.id}
                      className="chat-widget__quick-reply"
                      onClick={() => handleQuickReply(reply)}
                    >
                      <span>{reply.icon}</span>
                      <span>{reply.text}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="chat-widget__input-container">
                <input
                  ref={inputRef}
                  type="text"
                  className="chat-widget__input"
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button
                  className="chat-widget__send-btn"
                  onClick={() => sendMessage()}
                  disabled={!inputValue.trim()}
                  aria-label="Send message"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="22" y1="2" x2="11" y2="13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Chat Button */}
      <button
        className={`chat-widget__button ${showPulse ? 'chat-widget__button--pulse' : ''} ${isOpen ? 'chat-widget__button--open' : ''}`}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="chat-widget__icon chat-widget__icon--close">
            <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
            <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="chat-widget__icon chat-widget__icon--chat">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {/* Unread Badge */}
        {unreadCount > 0 && !isOpen && (
          <span className="chat-widget__badge">{unreadCount}</span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;