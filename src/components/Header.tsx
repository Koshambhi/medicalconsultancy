
import React from "react";
import { Button } from "@/components/ui/button";
import { AppView } from "../types";
import { useAppContext } from "../context/AppContext";
import { ArrowLeft, History, Search, Settings } from "lucide-react";

const Header: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext();

  const goBack = () => {
    if (currentView === AppView.DOCTOR_PROFILE || currentView === AppView.BOOKING) {
      setCurrentView(AppView.DOCTORS);
    } else if (currentView === AppView.CONFIRMATION) {
      setCurrentView(AppView.CHAT);
    } else {
      setCurrentView(AppView.CHAT);
    }
  };

  const showBackButton = currentView !== AppView.CHAT;

  return (
    <header className="border-b sticky top-0 z-10 bg-background">
      <div className="container max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBackButton && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="mr-2" 
              onClick={goBack}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div 
            className="font-bold text-lg text-primary cursor-pointer" 
            onClick={() => setCurrentView(AppView.CHAT)}
          >
            Instant Medical Consultancy Booking
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCurrentView(AppView.DOCTORS)}
            className={currentView === AppView.DOCTORS ? "text-primary" : ""}
          >
            <Search className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCurrentView(AppView.HISTORY)}
            className={currentView === AppView.HISTORY ? "text-primary" : ""}
          >
            <History className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCurrentView(AppView.SETTINGS)}
            className={currentView === AppView.SETTINGS ? "text-primary" : ""}
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
