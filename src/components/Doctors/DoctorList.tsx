
import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import DoctorCard from "./DoctorCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Doctor } from "../../types";
import { doctors } from "../../data/doctors";

const DoctorList: React.FC = () => {
  const { filteredDoctors, setFilteredDoctors } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [gender, setGender] = useState<string | undefined>(undefined);
  const [maxDistance, setMaxDistance] = useState<number>(10);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    let filtered = doctors;
    
    // Apply search term filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(term) ||
          doctor.specialty.toLowerCase().includes(term) ||
          doctor.description.toLowerCase().includes(term)
      );
    }
    
    // Apply gender filter
    if (gender && gender !== "all") {
      filtered = filtered.filter((doctor) => doctor.gender === gender);
    }
    
    // Apply distance filter
    if (maxDistance < 10) {
      filtered = filtered.filter((doctor) => 
        (doctor.distance || 0) <= maxDistance
      );
    }
    
    setFilteredDoctors(filtered);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setGender(undefined);
    setMaxDistance(10);
    setFilteredDoctors(doctors);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-bold text-xl mb-4">Find Doctors</h2>
        
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <Input
              placeholder="Search by name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div>
            <Label className="block mb-2">Gender</Label>
            <RadioGroup
              value={gender}
              onValueChange={setGender}
              className="flex space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all">All</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
            </RadioGroup>
          </div>
          
          <div>
            <Label className="block mb-2">
              Maximum Distance: {maxDistance < 10 ? `${maxDistance} km` : "Any"}
            </Label>
            <Slider
              value={[maxDistance]}
              min={1}
              max={10}
              step={1}
              onValueChange={(value) => setMaxDistance(value[0])}
              className="my-4"
            />
          </div>
          
          <div className="flex space-x-2">
            <Button type="submit" className="flex-1">
              Apply Filters
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="flex-1"
            >
              Clear Filters
            </Button>
          </div>
        </form>
      </div>
      
      <div>
        <h2 className="font-bold text-xl mb-4">
          {filteredDoctors.length} Doctors Found
        </h2>
        
        <div className="space-y-4">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))
          ) : (
            <div className="text-center py-8 bg-accent rounded-lg">
              <p className="text-muted-foreground">No doctors found matching your criteria.</p>
              <Button onClick={clearFilters} variant="link">
                Clear filters to see all doctors
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
