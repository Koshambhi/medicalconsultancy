
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppContext } from "../../context/AppContext";
import { findDoctorsBySymptoms } from "../../data/doctors";
import ChatMessage from "./ChatMessage";
import { AppView } from "../../types";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form";

const ChatInterface: React.FC = () => {
  const {
    chatMessages,
    addUserMessage,
    addAssistantMessage,
    isTyping,
    setIsTyping,
    filteredDoctors,
    setFilteredDoctors,
    setCurrentView,
    setSelectedDoctor,
    updatePatientInfo,
    setPatientInfo
  } = useAppContext();

  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [waitingForDoctorConfirmation, setWaitingForDoctorConfirmation] = useState(false);
  const [collectingPatientInfo, setCollectingPatientInfo] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping, collectingPatientInfo]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!message.trim()) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Store the message before clearing input
    const userInput = message.toLowerCase();
    
    // Clear input field
    setMessage("");
    
    // Handle confirmation responses
    if (waitingForDoctorConfirmation && 
        (userInput.includes("yes") || userInput.includes("yeah") || userInput.includes("sure") || userInput.includes("ok"))) {
      setWaitingForDoctorConfirmation(false);
      
      // Show doctor list response
      setIsTyping(true);
      setTimeout(() => {
        if (filteredDoctors.length > 0) {
          // Display doctor info in chat
          const doctorListText = filteredDoctors.map(doc => 
            `- ${doc.name}, ${doc.specialty} (${doc.location})`
          ).join("\n");
          
          addAssistantMessage(`Here are the doctors that can help you:\n\n${doctorListText}\n\nYou can click the "Browse All Doctors" button below to see detailed profiles.`);
          
          // If there's only one doctor, set it as selected
          if (filteredDoctors.length === 1) {
            setSelectedDoctor(filteredDoctors[0]);
          }
        }
        setIsTyping(false);
      }, 1000);
      
      return;
    }
    
    // Check if this is a booking request
    if (userInput.includes("book") || 
        userInput.includes("consultation") || 
        userInput.includes("appointment") || 
        userInput.includes("schedule")) {
      
      if (filteredDoctors.length > 0) {
        // Set the first doctor as selected if not already set
        if (filteredDoctors.length === 1) {
          setSelectedDoctor(filteredDoctors[0]);
        }
        
        // Start collecting patient information
        setIsTyping(true);
        setTimeout(() => {
          addAssistantMessage("Great! To book a consultation, I'll need some information from you. What is your full name?");
          setCollectingPatientInfo(true);
          setIsTyping(false);
        }, 1000);
        return;
      }
    }
    
    // Handle patient information collection
    if (collectingPatientInfo) {
      handlePatientInfoCollection(userInput);
      return;
    }
    
    // Set typing indicator
    setIsTyping(true);
    
    // Process user message and generate response
    setTimeout(async () => {
      // Find doctors based on symptoms
      const matchedDoctors = findDoctorsBySymptoms(userInput);
      setFilteredDoctors(matchedDoctors);
      
      // Generate assistant response
      let response = "";
      if (matchedDoctors.length > 0) {
        response = `Based on your symptoms, I've found ${matchedDoctors.length} doctor${matchedDoctors.length > 1 ? 's' : ''} who can help you. Would you like to see the list of doctors?`;
        setWaitingForDoctorConfirmation(true);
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

  const handlePatientInfoCollection = (userInput: string) => {
    if (!patientName) {
      setPatientName(userInput);
      setIsTyping(true);
      setTimeout(() => {
        addAssistantMessage(`Thanks, ${userInput}. Now, please provide your contact number:`);
        setIsTyping(false);
      }, 1000);
    } else if (!patientPhone) {
      setPatientPhone(userInput);
      setIsTyping(true);
      
      // Save patient info to context
      updatePatientInfo({
        fullName: patientName,
        contactNumber: userInput
      });
      
      setTimeout(() => {
        addAssistantMessage("Thank you for providing your information. I'll now direct you to the booking page to complete your consultation booking.");
        setIsTyping(false);
        
        // Wait a bit more before redirecting to show the message
        setTimeout(() => {
          setCurrentView(AppView.BOOKING);
        }, 1500);
      }, 1000);
    }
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
