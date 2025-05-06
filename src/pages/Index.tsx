
import React from "react";
import { AppProvider } from "../context/AppContext";
import { AppView } from "../types";
import Layout from "../components/Layout";
import ChatInterface from "../components/Chat/ChatInterface";
import DoctorList from "../components/Doctors/DoctorList";
import DoctorProfile from "../components/Doctors/DoctorProfile";
import BookingForm from "../components/Booking/BookingForm";
import Confirmation from "../components/Booking/Confirmation";
import ConsultationHistory from "../components/History/ConsultationHistory";
import Settings from "../components/Settings/Settings";
import { useAppContext } from "../context/AppContext";

const AppContent = () => {
  const { currentView } = useAppContext();

  return (
    <Layout>
      {currentView === AppView.CHAT && <ChatInterface />}
      {currentView === AppView.DOCTORS && <DoctorList />}
      {currentView === AppView.DOCTOR_PROFILE && <DoctorProfile />}
      {currentView === AppView.BOOKING && <BookingForm />}
      {currentView === AppView.CONFIRMATION && <Confirmation />}
      {currentView === AppView.HISTORY && <ConsultationHistory />}
      {currentView === AppView.SETTINGS && <Settings />}
    </Layout>
  );
};

const Index = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default Index;
