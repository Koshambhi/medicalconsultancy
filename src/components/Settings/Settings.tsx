
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { useToast } from "@/components/ui/use-toast";

const Settings: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(false);
  const [locationEnabled, setLocationEnabled] = React.useState(true);
  const { toast } = useToast();

  const handleToggleNotifications = async () => {
    try {
      if (notificationsEnabled) {
        setNotificationsEnabled(false);
        toast({
          title: "Notifications disabled",
          description: "You will no longer receive notifications",
        });
      } else if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          setNotificationsEnabled(true);
          toast({
            title: "Notifications enabled",
            description: "You will now receive notifications for your consultations",
          });
        }
      }
    } catch (error) {
      console.error("Error toggling notifications:", error);
    }
  };

  const handleToggleLocation = () => {
    setLocationEnabled(!locationEnabled);
    toast({
      title: locationEnabled ? "Location disabled" : "Location enabled",
      description: locationEnabled
        ? "You've disabled location access"
        : "You've enabled location access",
    });
  };

  const handleClearData = () => {
    // In a real app, this would clear stored user data
    localStorage.clear();
    toast({
      title: "Data cleared",
      description: "All your locally stored data has been cleared",
    });
  };

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-bold text-2xl mb-6">Settings</h2>
      
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium text-lg mb-4">Permissions</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive alerts for your consultations
                  </p>
                </div>
                <Toggle
                  pressed={notificationsEnabled}
                  onPressedChange={handleToggleNotifications}
                />
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Location Access</p>
                  <p className="text-sm text-muted-foreground">
                    Allow access to find doctors near you
                  </p>
                </div>
                <Toggle
                  pressed={locationEnabled}
                  onPressedChange={handleToggleLocation}
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium text-lg mb-4">Data & Privacy</h3>
            
            <p className="text-sm text-muted-foreground mb-4">
              This application doesn't require a login. Your data is stored
              locally on your device and is not shared with third parties.
            </p>
            
            <Button
              variant="outline"
              className="w-full"
              onClick={handleClearData}
            >
              Clear All Data
            </Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="font-medium mb-2">About Instant Doc Find</h3>
            <p className="text-sm text-muted-foreground">
              Version 1.0.0
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              © {new Date().getFullYear()} Instant Doc Find - All rights reserved
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
