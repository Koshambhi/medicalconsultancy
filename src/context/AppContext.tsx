
import React, { createContext, useState, useContext, ReactNode } from "react";
import { AppView, ChatMessage, Doctor, PatientInfo, Consultation } from "../types";
import { v4 as uuidv4 } from "uuid";
import { doctors } from "../data/doctors";

interface AppContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  chatMessages: ChatMessage[];
  addUserMessage: (content: string) => void;
  addAssistantMessage: (content: string) => void;
  isTyping: boolean;
  setIsTyping: (typing: boolean) => void;
  filteredDoctors: Doctor[];
  setFilteredDoctors: (doctors: Doctor[]) => void;
  selectedDoctor: Doctor | null;
  setSelectedDoctor: (doctor: Doctor | null) => void;
  patientInfo: PatientInfo | null;
  setPatientInfo: (info: PatientInfo | null) => void;
  updatePatientInfo: (info: Partial<PatientInfo>) => void;
  consultationHistory: Consultation[];
  addConsultation: (consultation: Partial<Consultation>) => void;
  getConsultationHistory: (contactNumber: string) => Consultation[];
  latestConsultation: Consultation | null;
  clearChat: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.CHAT);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: uuidv4(),
      content: "Hello! I'm your virtual health assistant. How can I help you today?",
      role: "assistant",
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(doctors);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [patientInfo, setPatientInfo] = useState<PatientInfo | null>(null);
  const [consultationHistory, setConsultationHistory] = useState<Consultation[]>([]);
  const [latestConsultation, setLatestConsultation] = useState<Consultation | null>(null);

  const addUserMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: uuidv4(),
      content,
      role: "user",
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const addAssistantMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: uuidv4(),
      content,
      role: "assistant",
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const updatePatientInfo = (info: Partial<PatientInfo>) => {
    setPatientInfo(prev => {
      if (!prev) return info as PatientInfo;
      return { ...prev, ...info };
    });
  };

  const addConsultation = (consultation: Partial<Consultation>) => {
    if (!patientInfo) return;
    
    const newConsultation: Consultation = {
      id: uuidv4(),
      doctorId: selectedDoctor?.id || '',
      patientInfo: patientInfo,
      date: new Date(),
      status: 'booked',
      mode: consultation.mode || 'video',
      symptoms: consultation.symptoms || []
    };
    
    setConsultationHistory(prev => [...prev, newConsultation]);
    setLatestConsultation(newConsultation);
  };

  const getConsultationHistory = (contactNumber: string): Consultation[] => {
    return consultationHistory.filter(
      consultation => consultation.patientInfo.contactNumber === contactNumber
    );
  };

  const clearChat = () => {
    setChatMessages([{
      id: uuidv4(),
      content: "Hello! I'm your virtual health assistant. How can I help you today?",
      role: "assistant",
      timestamp: new Date()
    }]);
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        chatMessages,
        addUserMessage,
        addAssistantMessage,
        isTyping,
        setIsTyping,
        filteredDoctors,
        setFilteredDoctors,
        selectedDoctor,
        setSelectedDoctor,
        patientInfo,
        setPatientInfo,
        updatePatientInfo,
        consultationHistory,
        addConsultation,
        getConsultationHistory,
        latestConsultation,
        clearChat
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
