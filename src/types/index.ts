
// Message types for chat
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
}

// Doctor types
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  description: string;
  gender: 'male' | 'female' | 'other';
  profileImage: string;
  experience: number;
  location: string;
  distance?: number;
  consultationModes: ('video' | 'audio' | 'chat')[];
  languages: string[];
  rating: number;
  reviewCount: number;
  availability: {
    today: boolean;
    nextAvailable?: string;
  };
}

// Patient types
export interface PatientInfo {
  fullName: string;
  contactNumber: string;
  location?: string;
  preferredMode?: 'video' | 'audio' | 'chat';
}

// Consultation types
export interface Consultation {
  id: string;
  doctorId: string;
  patientInfo: PatientInfo;
  date: Date;
  status: 'booked' | 'completed' | 'cancelled';
  mode: 'video' | 'audio' | 'chat';
  symptoms: string[];
}

// Navigation types
export enum AppView {
  CHAT = 'chat',
  DOCTORS = 'doctors',
  DOCTOR_PROFILE = 'doctorProfile',
  BOOKING = 'booking',
  HISTORY = 'history',
  CONFIRMATION = 'confirmation',
  SETTINGS = 'settings'
}
