
import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Phone, MessageSquare } from "lucide-react";
import { Consultation } from "../../types";
import { useToast } from "@/components/ui/use-toast";

const ConsultationHistory: React.FC = () => {
  const [contactNumber, setContactNumber] = useState("");
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [isSearched, setIsSearched] = useState(false);
  
  const { getConsultationHistory } = useAppContext();
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactNumber || contactNumber.length < 10) {
      toast({
        title: "Invalid contact number",
        description: "Please enter a valid contact number",
        variant: "destructive",
      });
      return;
    }
    
    const history = getConsultationHistory(contactNumber);
    setConsultations(history);
    setIsSearched(true);
    
    if (history.length === 0) {
      toast({
        title: "No consultations found",
        description: "No consultation history found for this contact number",
      });
    }
  };

  const getModeIcon = (mode: 'video' | 'audio' | 'chat') => {
    switch (mode) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "audio":
        return <Phone className="h-4 w-4" />;
      case "chat":
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-bold text-2xl mb-6">Consultation History</h2>
      
      <div className="bg-accent rounded-lg p-4 mb-6">
        <p className="text-sm">
          Enter your contact number to view your consultation history. We don't require login or registration.
        </p>
      </div>
      
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <Input
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="Enter your contact number"
            type="tel"
            className="flex-1"
          />
          <Button type="submit">Search</Button>
        </div>
      </form>
      
      {isSearched && (
        <>
          <h3 className="font-medium text-lg mb-4">
            {consultations.length} Consultations Found
          </h3>
          
          {consultations.length > 0 ? (
            <div className="space-y-4">
              {consultations.map((consultation) => (
                <Card key={consultation.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">
                          {consultation.patientInfo.fullName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(consultation.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-accent px-2 py-1 rounded-full">
                        {getModeIcon(consultation.mode)}
                        <span className="text-xs">
                          {consultation.mode.charAt(0).toUpperCase() +
                            consultation.mode.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <p className="text-xs text-muted-foreground">Symptoms</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {consultation.symptoms.map((symptom, index) => (
                          <span
                            key={index}
                            className="text-xs bg-accent rounded-full px-2 py-1"
                          >
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-accent rounded-lg">
              <p className="text-muted-foreground">
                No consultation history found for this contact number.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ConsultationHistory;
