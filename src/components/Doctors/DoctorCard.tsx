
import React from "react";
import { Doctor, AppView } from "../../types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAppContext } from "../../context/AppContext";
import { Video, Phone, MessageSquare } from "lucide-react";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const { setSelectedDoctor, setCurrentView } = useAppContext();

  const handleViewProfile = () => {
    setSelectedDoctor(doctor);
    setCurrentView(AppView.DOCTOR_PROFILE);
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/4">
            <img
              src={doctor.profileImage}
              alt={doctor.name}
              className="h-full w-full object-cover aspect-square"
            />
          </div>
          <div className="flex-1 p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{doctor.name}</h3>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium flex items-center gap-1">
                  <span>⭐</span>
                  <span>{doctor.rating}</span>
                  <span className="text-muted-foreground">({doctor.reviewCount})</span>
                </div>
                {doctor.distance && (
                  <p className="text-xs text-muted-foreground">
                    {doctor.distance} km away
                  </p>
                )}
              </div>
            </div>
            
            <p className="mt-2 text-sm line-clamp-2">{doctor.description}</p>
            
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-xs bg-accent rounded-full px-2 py-1">
                {doctor.experience} years exp
              </span>
              {doctor.languages.map((lang) => (
                <span
                  key={lang}
                  className="text-xs bg-accent rounded-full px-2 py-1"
                >
                  {lang}
                </span>
              ))}
              {doctor.consultationModes.includes("video") && (
                <span className="text-xs bg-accent rounded-full px-2 py-1 flex items-center gap-1">
                  <Video className="h-3 w-3" />
                  Video
                </span>
              )}
              {doctor.consultationModes.includes("audio") && (
                <span className="text-xs bg-accent rounded-full px-2 py-1 flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  Audio
                </span>
              )}
              {doctor.consultationModes.includes("chat") && (
                <span className="text-xs bg-accent rounded-full px-2 py-1 flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  Chat
                </span>
              )}
            </div>
            
            <div className="mt-4 flex justify-between items-center">
              <div>
                <span className={`text-sm font-medium ${doctor.availability.today ? 'text-green-600' : 'text-amber-600'}`}>
                  {doctor.availability.today ? "Available Today" : doctor.availability.nextAvailable}
                </span>
              </div>
              <Button onClick={handleViewProfile}>View Profile</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;
