
import { Doctor } from "../types";

// Sample data for doctors
export const doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Sarah Johnson",
    specialty: "Neurologist",
    description: "Specializes in headaches, migraines, and other neurological disorders with over 12 years of experience.",
    gender: "female",
    profileImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 12,
    location: "Downtown Medical Center",
    distance: 2.5,
    consultationModes: ["video", "audio", "chat"],
    languages: ["English", "Spanish"],
    rating: 4.8,
    reviewCount: 124,
    availability: {
      today: true
    }
  },
  {
    id: "d2",
    name: "Dr. Michael Chen",
    specialty: "Cardiologist",
    description: "Expert in heart conditions, chest pain, and cardiovascular health with 15 years of clinical experience.",
    gender: "male",
    profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 15,
    location: "Heart & Vascular Institute",
    distance: 3.8,
    consultationModes: ["video", "audio"],
    languages: ["English", "Mandarin"],
    rating: 4.9,
    reviewCount: 210,
    availability: {
      today: false,
      nextAvailable: "Tomorrow"
    }
  },
  {
    id: "d3",
    name: "Dr. Emily Rodriguez",
    specialty: "Gastroenterologist",
    description: "Focuses on digestive issues, stomach pain, and gastrointestinal health with 10 years of dedicated practice.",
    gender: "female",
    profileImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 10,
    location: "Digestive Health Center",
    distance: 1.2,
    consultationModes: ["video", "chat"],
    languages: ["English", "Spanish", "Portuguese"],
    rating: 4.7,
    reviewCount: 98,
    availability: {
      today: true
    }
  },
  {
    id: "d4",
    name: "Dr. James Wilson",
    specialty: "General Physician",
    description: "Comprehensive care for various health concerns including common illnesses, preventive care, and chronic disease management.",
    gender: "male",
    profileImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 8,
    location: "Family Health Clinic",
    distance: 0.7,
    consultationModes: ["video", "audio", "chat"],
    languages: ["English"],
    rating: 4.6,
    reviewCount: 156,
    availability: {
      today: true
    }
  },
  {
    id: "d5",
    name: "Dr. Lisa Patel",
    specialty: "Dermatologist",
    description: "Expert in skin conditions, allergies, and dermatological procedures with extensive training and research.",
    gender: "female",
    profileImage: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 11,
    location: "Skin & Wellness Center",
    distance: 4.3,
    consultationModes: ["video", "chat"],
    languages: ["English", "Hindi", "Gujarati"],
    rating: 4.9,
    reviewCount: 187,
    availability: {
      today: false,
      nextAvailable: "In 2 days"
    }
  },
  {
    id: "d6",
    name: "Dr. Robert Taylor",
    specialty: "Psychiatrist",
    description: "Compassionate care for mental health concerns including anxiety, depression, and stress management.",
    gender: "male",
    profileImage: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300",
    experience: 14,
    location: "Mental Wellness Institute",
    distance: 5.1,
    consultationModes: ["video", "audio"],
    languages: ["English", "French"],
    rating: 4.8,
    reviewCount: 132,
    availability: {
      today: true
    }
  }
];

// Helper function to match symptoms to specialties
export const specialtyBySymptom: Record<string, string[]> = {
  "headache": ["Neurologist"],
  "migraine": ["Neurologist"],
  "dizziness": ["Neurologist", "General Physician"],
  "chest pain": ["Cardiologist", "General Physician"],
  "heart": ["Cardiologist"],
  "palpitations": ["Cardiologist"],
  "stomach pain": ["Gastroenterologist", "General Physician"],
  "nausea": ["Gastroenterologist", "General Physician"],
  "vomiting": ["Gastroenterologist", "General Physician"],
  "diarrhea": ["Gastroenterologist", "General Physician"],
  "constipation": ["Gastroenterologist", "General Physician"],
  "rash": ["Dermatologist", "General Physician"],
  "skin": ["Dermatologist"],
  "acne": ["Dermatologist"],
  "eczema": ["Dermatologist"],
  "anxiety": ["Psychiatrist", "General Physician"],
  "depression": ["Psychiatrist"],
  "stress": ["Psychiatrist", "General Physician"],
  "fever": ["General Physician"],
  "cold": ["General Physician"],
  "flu": ["General Physician"],
  "cough": ["General Physician"],
  "sore throat": ["General Physician"],
  "pain": ["General Physician"]
};

// Function to find relevant doctors based on symptoms
export const findDoctorsBySymptoms = (symptoms: string): Doctor[] => {
  const lowerSymptoms = symptoms.toLowerCase();
  const relevantSpecialties = new Set<string>();
  
  // Check for matching symptoms in our mapping
  Object.entries(specialtyBySymptom).forEach(([symptom, specialties]) => {
    if (lowerSymptoms.includes(symptom)) {
      specialties.forEach(specialty => relevantSpecialties.add(specialty));
    }
  });
  
  // If no specific symptoms matched, return general physicians
  if (relevantSpecialties.size === 0) {
    relevantSpecialties.add("General Physician");
  }
  
  // Return doctors that match the relevant specialties
  return doctors.filter(doctor => 
    Array.from(relevantSpecialties).some(specialty => 
      doctor.specialty.includes(specialty)
    )
  );
};
