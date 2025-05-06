
import React from "react";
import { useAppContext } from "../../context/AppContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppView } from "../../types";
import { Check, Video, Phone, MessageSquare, Clock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Confirmation: React.FC = () => {
  const { latestConsultation, selectedDoctor, setCurrentView, clearChat } = useAppContext();
  const { toast } = useToast();

  if (!latestConsultation || !selectedDoctor) {
    setCurrentView(AppView.CHAT);
    return null;
  }

  const { patientInfo, mode, date } = latestConsultation;
  
  const handleStartChat = () => {
    clearChat();
    setCurrentView(AppView.CHAT);
    toast({
      title: "Booking Confirmed",
      description: `Your consultation with ${selectedDoctor.name} has been booked successfully.`,
    });
  };

  const getModeIcon = () => {
    switch (mode) {
      case "video":
        return <Video className="h-5 w-5" />;
      case "audio":
        return <Phone className="h-5 w-5" />;
      case "chat":
        return <MessageSquare className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getModeLabel = () => {
    switch (mode) {
      case "video":
        return "Video Call";
      case "audio":
        return "Audio Call";
      case "chat":
        return "Chat";
      default:
        return "Consultation";
    }
  };

  return (
    <div className="max-w-lg mx-auto text-center">
      <div className="flex justify-center mb-8">
        <div className="bg-green-100 rounded-full p-6">
          <Check className="h-12 w-12 text-green-600" />
        </div>
      </div>
      
      <h2 className="font-bold text-2xl mb-2">Booking Confirmed!</h2>
      <p className="text-muted-foreground mb-8">
        Your consultation has been scheduled successfully.
      </p>
      
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={selectedDoctor.profileImage}
              alt={selectedDoctor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="text-left">
              <h3 className="font-bold">{selectedDoctor.name}</h3>
              <p className="text-sm text-muted-foreground">
                {selectedDoctor.specialty}
              </p>
            </div>
          </div>
          
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-full">
                {getModeIcon()}
              </div>
              <div>
                <p className="text-sm font-medium">Consultation Type</p>
                <p className="text-muted-foreground">{getModeLabel()}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-full">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium">Date & Time</p>
                <p className="text-muted-foreground">
                  {new Date(date).toLocaleDateString()} (Today)
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-4 pt-4">
            <p className="text-sm text-muted-foreground mb-1">Patient Details</p>
            <p className="font-medium">{patientInfo.fullName}</p>
            <p className="text-muted-foreground">{patientInfo.contactNumber}</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-3">
        <Button onClick={handleStartChat} className="w-full">
          Return to Chat
        </Button>
        <Button variant="outline" onClick={() => setCurrentView(AppView.DOCTORS)} className="w-full">
          Browse More Doctors
        </Button>
      </div>
    </div>
  );
};

export default Confirmation;
