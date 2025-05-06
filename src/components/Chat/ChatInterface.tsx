
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppContext } from "../../context/AppContext";
import { findDoctorsBySymptoms } from "../../data/doctors";
import ChatMessage from "./ChatMessage";
import { AppView } from "../../types";

const ChatInterface: React.FC = () => {
  const {
    chatMessages,
    addUserMessage,
    addAssistantMessage,
    isTyping,
    setIsTyping,
    setFilteredDoctors,
    setCurrentView
  } = useAppContext();

  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!message.trim()) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input field
    setMessage("");
    
    // Set typing indicator
    setIsTyping(true);
    
    // Process user message and generate response
    setTimeout(async () => {
      const userInput = message.toLowerCase();
      
      // Find doctors based on symptoms
      const matchedDoctors = findDoctorsBySymptoms(userInput);
      setFilteredDoctors(matchedDoctors);
      
      // Generate assistant response
      let response = "";
      if (matchedDoctors.length > 0) {
        response = `Based on your symptoms, I've found ${matchedDoctors.length} doctors who can help you. Would you like to see the list of doctors?`;
      } else {
        response = "I understand you're not feeling well. Let me help you find the right doctor. Could you provide more details about your symptoms?";
      }
      
      // Add assistant response with delay to simulate typing
      setTimeout(() => {
        addAssistantMessage(response);
        setIsTyping(false);
      }, 1000);
    }, 500);
  };

  const handleViewDoctors = () => {
    setCurrentView(AppView.DOCTORS);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex-1 overflow-y-auto mb-4 p-4">
        {chatMessages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        
        {isTyping && (
          <div className="assistant-message chat-bubble typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your symptoms or ask about doctors..."
          className="flex-1"
        />
        <Button type="submit" disabled={!message.trim()}>
          Send
        </Button>
      </form>
      
      <div className="mt-4">
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={handleViewDoctors}
        >
          Browse All Doctors
        </Button>
      </div>
    </div>
  );
};

export default ChatInterface;
