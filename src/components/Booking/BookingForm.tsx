
import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AppView } from "../../types";
import { Video, Phone, MessageSquare } from "lucide-react";

const BookingForm: React.FC = () => {
  const { selectedDoctor, patientInfo, updatePatientInfo, addConsultation, setCurrentView } = useAppContext();
  
  const [fullName, setFullName] = useState(patientInfo?.fullName || "");
  const [contactNumber, setContactNumber] = useState(patientInfo?.contactNumber || "");
  const [location, setLocation] = useState(patientInfo?.location || "");
  const [consultationMode, setConsultationMode] = useState<"video" | "audio" | "chat">(
    patientInfo?.preferredMode || "video"
  );
  const [formError, setFormError] = useState("");

  if (!selectedDoctor) {
    setCurrentView(AppView.DOCTORS);
    return null;
  }

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`);
        },
        (err) => {
          console.error("Error getting location:", err);
          setLocation("Location access denied");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!fullName.trim() || !contactNumber.trim()) {
      setFormError("Please fill in all required fields");
      return;
    }
    
    if (contactNumber.length < 10) {
      setFormError("Please enter a valid contact number");
      return;
    }
    
    // Update patient info in context
    updatePatientInfo({
      fullName,
      contactNumber,
      location,
      preferredMode: consultationMode,
    });
    
    // Create a consultation
    addConsultation({
      mode: consultationMode,
      symptoms: ["User reported symptoms"], // This could be improved with actual symptoms
    });
    
    // Navigate to confirmation page
    setCurrentView(AppView.CONFIRMATION);
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="font-bold text-2xl mb-6">Book Consultation</h2>
      
      <div className="bg-accent p-4 rounded-lg mb-6">
        <div className="flex items-center gap-3 mb-2">
          <img
            src={selectedDoctor.profileImage}
            alt={selectedDoctor.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h3 className="font-bold">{selectedDoctor.name}</h3>
            <p className="text-sm text-muted-foreground">
              {selectedDoctor.specialty}
            </p>
          </div>
        </div>
        <p className="text-sm">
          Booking a consultation with {selectedDoctor.name}. Please fill in your details below.
        </p>
      </div>
      
      {formError && (
        <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4">
          {formError}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="contactNumber">Contact Number *</Label>
          <Input
            id="contactNumber"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="Enter your contact number"
            type="tel"
            required
          />
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="location">Your Location</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleGetLocation}
            >
              Get Current Location
            </Button>
          </div>
          <Input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location or use current location"
          />
        </div>
        
        <div className="space-y-3">
          <Label>Consultation Mode</Label>
          <RadioGroup
            value={consultationMode}
            onValueChange={(value) => setConsultationMode(value as "video" | "audio" | "chat")}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {selectedDoctor.consultationModes.includes("video") && (
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="video" id="video" />
                <Label htmlFor="video" className="flex items-center gap-2 cursor-pointer">
                  <Video className="h-4 w-4" /> Video Call
                </Label>
              </div>
            )}
            {selectedDoctor.consultationModes.includes("audio") && (
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="audio" id="audio" />
                <Label htmlFor="audio" className="flex items-center gap-2 cursor-pointer">
                  <Phone className="h-4 w-4" /> Audio Call
                </Label>
              </div>
            )}
            {selectedDoctor.consultationModes.includes("chat") && (
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="chat" id="chat" />
                <Label htmlFor="chat" className="flex items-center gap-2 cursor-pointer">
                  <MessageSquare className="h-4 w-4" /> Chat
                </Label>
              </div>
            )}
          </RadioGroup>
        </div>
        
        <Button type="submit" className="w-full">
          Confirm Booking
        </Button>
      </form>
    </div>
  );
};

export default BookingForm;
