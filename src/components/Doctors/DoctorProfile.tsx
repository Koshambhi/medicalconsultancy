
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAppContext } from "../../context/AppContext";
import { AppView } from "../../types";
import { Video, Phone, MessageSquare, MapPin, Clock, Languages } from "lucide-react";

const DoctorProfile: React.FC = () => {
  const { selectedDoctor, setCurrentView } = useAppContext();

  if (!selectedDoctor) {
    setCurrentView(AppView.DOCTORS);
    return null;
  }

  const handleBookAppointment = () => {
    setCurrentView(AppView.BOOKING);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3 flex flex-col items-center">
              <img
                src={selectedDoctor.profileImage}
                alt={selectedDoctor.name}
                className="rounded-full w-48 h-48 object-cover"
              />
              <div className="mt-4 text-center">
                <h2 className="font-bold text-2xl">{selectedDoctor.name}</h2>
                <p className="text-primary">{selectedDoctor.specialty}</p>
                <div className="flex items-center justify-center mt-2">
                  <span className="mr-1">⭐</span>
                  <span className="font-medium">{selectedDoctor.rating}</span>
                  <span className="text-muted-foreground ml-1">
                    ({selectedDoctor.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="font-medium text-lg mb-2">About</h3>
              <p className="text-muted-foreground">
                {selectedDoctor.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <Clock className="text-primary h-5 w-5" />
                  <div>
                    <p className="text-sm font-medium">Experience</p>
                    <p className="text-muted-foreground">
                      {selectedDoctor.experience} years
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="text-primary h-5 w-5" />
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-muted-foreground">
                      {selectedDoctor.location}
                      {selectedDoctor.distance && ` (${selectedDoctor.distance} km away)`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Languages className="text-primary h-5 w-5" />
                  <div>
                    <p className="text-sm font-medium">Languages</p>
                    <p className="text-muted-foreground">
                      {selectedDoctor.languages.join(", ")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="text-primary h-5 w-5" />
                  <div>
                    <p className="text-sm font-medium">Availability</p>
                    <p className={`${
                      selectedDoctor.availability.today
                        ? "text-green-600"
                        : "text-amber-600"
                    }`}>
                      {selectedDoctor.availability.today
                        ? "Available Today"
                        : selectedDoctor.availability.nextAvailable}
                    </p>
                  </div>
                </div>
              </div>
              
              <h3 className="font-medium text-lg mt-6 mb-2">
                Consultation Options
              </h3>
              <div className="flex flex-wrap gap-3">
                {selectedDoctor.consultationModes.includes("video") && (
                  <div className="bg-accent p-3 rounded-lg flex items-center gap-2">
                    <Video className="text-primary h-5 w-5" />
                    <span>Video Call</span>
                  </div>
                )}
                {selectedDoctor.consultationModes.includes("audio") && (
                  <div className="bg-accent p-3 rounded-lg flex items-center gap-2">
                    <Phone className="text-primary h-5 w-5" />
                    <span>Audio Call</span>
                  </div>
                )}
                {selectedDoctor.consultationModes.includes("chat") && (
                  <div className="bg-accent p-3 rounded-lg flex items-center gap-2">
                    <MessageSquare className="text-primary h-5 w-5" />
                    <span>Chat</span>
                  </div>
                )}
              </div>
              
              <Button onClick={handleBookAppointment} className="w-full mt-6">
                Book Consultation
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorProfile;
