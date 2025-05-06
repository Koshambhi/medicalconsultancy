
import React from "react";
import { ChatMessage as ChatMessageType } from "../../types";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === "user";
  
  return (
    <div
      className={cn(
        "mb-4",
        isUser ? "flex justify-end" : "flex justify-start"
      )}
    >
      <div
        className={cn(
          "chat-bubble",
          isUser ? "user-message" : "assistant-message"
        )}
      >
        {message.content}
      </div>
    </div>
  );
};

export default ChatMessage;
