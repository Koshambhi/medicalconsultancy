
import React from "react";
import { ChatMessage as ChatMessageType } from "../../types";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === "user";
  
  // Format message content to handle newlines properly
  const formattedContent = message.content.split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {line}
      {i < message.content.split('\n').length - 1 && <br />}
    </React.Fragment>
  ));
  
  return (
    <div
      className={cn(
        "mb-4",
        isUser ? "flex justify-end" : "flex justify-start"
      )}
    >
      <div
        className={cn(
          "chat-bubble max-w-[85%] p-3 rounded-lg",
          isUser 
            ? "user-message bg-primary text-primary-foreground" 
            : "assistant-message bg-muted"
        )}
      >
        {formattedContent}
      </div>
    </div>
  );
};

export default ChatMessage;
