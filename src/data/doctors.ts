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

// Example doctor data
export const doctors = [
  {
    id: "1",
    name: "Dr. James Wilson",
    specialty: "General Physician",
    description: "Dr. James Wilson is a dedicated physician with over 15 years of experience in treating a wide range of medical conditions. He specializes in diagnosing complex cases and developing personalized treatment plans.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/35.jpg",
    experience: 15,
    location: "Family Health Clinic",
    consultationModes: ["video", "audio", "chat"],
    languages: ["English", "Spanish"],
    rating: 4.8,
    reviewCount: 120,
    availability: {
      today: true
    }
  },
  {
    id: "2",
    name: "Dr. R S Shah",
    specialty: "MD Physician",
    description: "Dr. R S Shah is an experienced physician with expertise in internal medicine. Providing high-quality care to patients with a focus on preventive health and chronic disease management.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/42.jpg",
    experience: 12,
    location: "Bangalore",
    consultationModes: ["video", "audio", "chat"],
    languages: ["English", "Hindi", "Kannada"],
    rating: 4.7,
    reviewCount: 98,
    availability: {
      today: true
    }
  },
  {
    id: "3",
    name: "Dr. Emily Carter",
    specialty: "Dermatologist",
    description: "Dr. Emily Carter is a board-certified dermatologist specializing in medical, surgical, and cosmetic dermatology. She is dedicated to providing the highest quality of care to her patients.",
    gender: "female",
    profileImage: "https://randomuser.me/api/portraits/women/24.jpg",
    experience: 10,
    location: "Skin Health Center",
    consultationModes: ["video", "audio", "chat"],
    languages: ["English"],
    rating: 4.9,
    reviewCount: 155,
    availability: {
      today: false,
      nextAvailable: "Tomorrow"
    }
  },
  {
    id: "4",
    name: "Dr. Michael Brown",
    specialty: "Cardiologist",
    description: "Dr. Michael Brown is a leading cardiologist with extensive experience in diagnosing and treating heart conditions. He is committed to helping his patients improve their cardiovascular health.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/8.jpg",
    experience: 18,
    location: "Heart Care Clinic",
    consultationModes: ["video", "audio"],
    languages: ["English"],
    rating: 4.6,
    reviewCount: 89,
    availability: {
      today: false,
      nextAvailable: "2 days"
    }
  },
  {
    id: "5",
    name: "Dr. Aisha Khan",
    specialty: "Pediatrician",
    description: "Dr. Aisha Khan is a compassionate pediatrician dedicated to providing comprehensive medical care for infants, children, and adolescents. She focuses on creating a nurturing environment for her young patients.",
    gender: "female",
    profileImage: "https://randomuser.me/api/portraits/women/66.jpg",
    experience: 9,
    location: "Children's Medical Center",
    consultationModes: ["video", "chat"],
    languages: ["English", "Urdu"],
    rating: 4.7,
    reviewCount: 112,
    availability: {
      today: true
    }
  },
  {
    id: "6",
    name: "Dr. Robert Smith",
    specialty: "Orthopedic Surgeon",
    description: "Dr. Robert Smith is a skilled orthopedic surgeon specializing in the treatment of musculoskeletal conditions and injuries. He is dedicated to helping his patients regain mobility and live pain-free lives.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/52.jpg",
    experience: 20,
    location: "Orthopedic Associates",
    consultationModes: ["video", "audio"],
    languages: ["English"],
    rating: 4.5,
    reviewCount: 76,
    availability: {
      today: false,
      nextAvailable: "3 days"
    }
  },
  {
    id: "7",
    name: "Dr. Maria Garcia",
    specialty: "Ophthalmologist",
    description: "Dr. Maria Garcia is a board-certified ophthalmologist specializing in the diagnosis and treatment of eye diseases and vision disorders. She is committed to providing the highest quality of eye care to her patients.",
    gender: "female",
    profileImage: "https://randomuser.me/api/portraits/women/11.jpg",
    experience: 14,
    location: "Eye Care Clinic",
    consultationModes: ["video", "audio", "chat"],
    languages: ["English", "Spanish"],
    rating: 4.8,
    reviewCount: 130,
    availability: {
      today: true
    }
  },
  {
    id: "8",
    name: "Dr. David Lee",
    specialty: "Psychiatrist",
    description: "Dr. David Lee is a compassionate psychiatrist specializing in the diagnosis and treatment of mental health disorders. He is dedicated to helping his patients improve their emotional well-being and lead fulfilling lives.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/47.jpg",
    experience: 11,
    location: "Mental Health Center",
    consultationModes: ["video", "chat"],
    languages: ["English", "Korean"],
    rating: 4.9,
    reviewCount: 165,
    availability: {
      today: false,
      nextAvailable: "Tomorrow"
    }
  },
  {
    id: "9",
    name: "Dr. Sarah Johnson",
    specialty: "Neurologist",
    description: "Dr. Sarah Johnson is a board-certified neurologist specializing in the diagnosis and treatment of neurological disorders. She is committed to providing the highest quality of care to her patients.",
    gender: "female",
    profileImage: "https://randomuser.me/api/portraits/women/39.jpg",
    experience: 16,
    location: "Neurology Clinic",
    consultationModes: ["video", "audio"],
    languages: ["English"],
    rating: 4.7,
    reviewCount: 95,
    availability: {
      today: true
    }
  },
  {
    id: "10",
    name: "Dr. Kevin Chen",
    specialty: "Gastroenterologist",
    description: "Dr. Kevin Chen is a skilled gastroenterologist specializing in the diagnosis and treatment of digestive system disorders. He is dedicated to helping his patients improve their digestive health and overall well-being.",
    gender: "male",
    profileImage: "https://randomuser.me/api/portraits/men/29.jpg",
    experience: 13,
    location: "Digestive Health Center",
    consultationModes: ["video", "audio", "chat"],
    languages: ["English", "Chinese"],
    rating: 4.6,
    reviewCount: 82,
    availability: {
      today: false,
      nextAvailable: "2 days"
    }
  }
];

// Function to find doctors based on symptoms
export function findDoctorsBySymptoms(symptoms: string): any[] {
  // Convert symptoms to lowercase for case-insensitive matching
  const lowercaseSymptoms = symptoms.toLowerCase();
  
  // Keywords for different specialties
  const specialtyKeywords = {
    "headache": ["neurologist", "general physician", "md physician"],
    "migraine": ["neurologist"],
    "back pain": ["orthopedic", "physiotherapist"],
    "skin": ["dermatologist"],
    "eye": ["ophthalmologist"],
    "heart": ["cardiologist"],
    "stomach": ["gastroenterologist"],
    "mental health": ["psychiatrist", "psychologist"],
    "fever": ["general physician", "md physician"],
    "cold": ["general physician", "md physician"],
    "cough": ["general physician", "pulmonologist", "md physician"],
    "joint pain": ["orthopedic", "rheumatologist"],
    "allergies": ["allergist", "immunologist"],
    "ear": ["ent specialist"],
    "throat": ["ent specialist"],
    "nose": ["ent specialist"],
    "children": ["pediatrician"],
    "pregnancy": ["gynecologist", "obstetrician"],
    "diabetes": ["endocrinologist", "md physician"],
    "breathing": ["pulmonologist"],
    "lung": ["pulmonologist"],
    "sleep": ["neurologist", "psychiatrist", "sleep specialist"],
    "book": ["general physician", "md physician"],
    "appointment": ["general physician", "md physician"],
    "consultation": ["general physician", "md physician"]
  };
  
  // Find matching specialties based on symptoms
  let matchedSpecialties: string[] = [];
  
  // Check for each keyword in the symptoms
  Object.entries(specialtyKeywords).forEach(([keyword, specialties]) => {
    if (lowercaseSymptoms.includes(keyword)) {
      matchedSpecialties = [...matchedSpecialties, ...specialties];
    }
  });
  
  // If no specific symptom matches, return all general physicians
  if (matchedSpecialties.length === 0) {
    matchedSpecialties = ["general physician", "md physician"];
  }
  
  // Remove duplicates from matched specialties
  matchedSpecialties = [...new Set(matchedSpecialties)];
  
  // Filter doctors by matched specialties
  return doctors.filter(doctor => {
    const doctorSpecialty = doctor.specialty.toLowerCase();
    return matchedSpecialties.some(specialty => doctorSpecialty.includes(specialty.toLowerCase()));
  });
}

// Export both doctors and findDoctorsBySymptoms
