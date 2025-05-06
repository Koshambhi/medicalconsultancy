
import React from "react";
import { useAppContext } from "../context/AppContext";
import { AppView } from "../types";
import Header from "./Header";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentView } = useAppContext();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main
        className={cn(
          "flex-1 container max-w-5xl mx-auto p-4 md:p-6",
          currentView === AppView.CHAT && "max-w-3xl"
        )}
      >
        {children}
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Instant Medical Consultancy Booking - Find the right doctor instantly
      </footer>
    </div>
  );
};

export default Layout;
