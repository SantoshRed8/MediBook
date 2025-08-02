import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import { Calendar, MapPin, Star, Search } from "lucide-react";
import DoctorCard from "@/components/ui/DoctorCard";

const DoctorsListPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [selectedDay, setSelectedDay] = useState("any");
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with actual API call
 const mockDoctors = [
   {
     id: "1",
     name: "Dr. Sarah Wilson",
     specialization: "Cardiology",
     experience: 8,
     fees: 500,
     rating: 4.8,
     location: "New York, NY",
     availableDays: ["Monday", "Tuesday", "Wednesday", "Friday"],
     timeSlots: ["09:00 AM", "10:00 AM", "02:00 PM", "03:00 PM"],
     photo: "/doctors/male1.avif",
   },
   {
     id: "2",
     name: "Dr. Michael Chen",
     specialization: "Dermatology",
     experience: 9,
     fees: 400,
     rating: 4.9,
     location: "Los Angeles, CA",
     availableDays: ["Monday", "Wednesday", "Thursday", "Saturday"],
     timeSlots: ["10:00 AM", "11:00 AM", "01:00 PM", "04:00 PM"],
     photo: "/doctors/male2.jpg",
   },
   {
     id: "3",
     name: "Dr. Emily Rodriguez",
     specialization: "Pediatrics",
     experience: 6,
     fees: 350,
     rating: 4.7,
     location: "Chicago, IL",
     availableDays: ["Tuesday", "Wednesday", "Thursday", "Friday"],
     timeSlots: ["09:00 AM", "11:00 AM", "02:00 PM", "05:00 PM"],
     photo: "/doctors/female1.avif",
   },
   {
     id: "4",
     name: "Dr. James Thompson",
     specialization: "Orthopedics",
     experience: 6,
     fees: 600,
     rating: 4.6,
     location: "Houston, TX",
     availableDays: ["Monday", "Tuesday", "Friday", "Saturday"],
     timeSlots: ["08:00 AM", "10:00 AM", "01:00 PM", "03:00 PM"],
     photo: "/doctors/male3.avif",
   },
   {
     id: "5",
     name: "Dr. Clara Evans",
     specialization: "ENT",
     experience: 7,
     fees: 450,
     rating: 4.5,
     location: "San Francisco, CA",
     availableDays: ["Monday", "Thursday", "Saturday"],
     timeSlots: ["09:30 AM", "11:30 AM", "03:00 PM", "05:00 PM"],
     bio: "Dr. Clara Evans specializes in ear, nose, and throat treatments...",
     photo: "/doctors/female2.avif",
   },
   {
     id: "6",
     name: "Dr. Rajesh Sharma",
     specialization: "Cardiologist",
     experience: 15,
     fees: 600,
     rating: 4.9,
     location: "Delhi, India",
     availableDays: ["Monday", "Wednesday", "Friday"],
     timeSlots: ["09:00 AM", "10:00 AM", "01:00 PM", "03:00 PM"],
     photo: "/doctors/male4.jpg",
     bio: "Dr. Rajesh Sharma is a renowned cardiologist with over 15 years of experience in treating heart conditions.",
   },
   {
     id: "7",
     name: "Dr. Kavya Reddy",
     specialization: "Dermatologist",
     experience: 10,
     fees: 500,
     rating: 4.8,
     location: "Hyderabad, India",
     availableDays: ["Tuesday", "Thursday", "Saturday"],
     timeSlots: ["10:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
     photo: "/doctors/female3.avif",
     bio: "Dr. Kavya Reddy is an experienced dermatologist who has helped thousands with skincare and cosmetic solutions.",
   },
   {
     id: "8",
     name: "Dr. Meena Singh",
     specialization: "Pediatrician",
     experience: 12,
     fees: 450,
     rating: 4.7,
     location: "Bangalore, India",
     availableDays: ["Monday", "Tuesday", "Friday"],
     timeSlots: ["09:30 AM", "12:00 PM", "03:30 PM", "05:00 PM"],
     photo: "/doctors/female4.jpeg",
     bio: "Dr. Meena Singh specializes in children's health and has over a decade of experience in pediatric medicine.",
   },
   {
     id: "9",
     name: "Dr. Ankit Verma",
     specialization: "Orthopedic Surgeon",
     experience: 9,
     fees: 550,
     rating: 4.6,
     location: "Mumbai, India",
     availableDays: ["Wednesday", "Friday", "Saturday"],
     timeSlots: ["08:00 AM", "10:30 AM", "01:30 PM", "04:00 PM"],
     photo: "/doctors/male5.jpg",
     bio: "Dr. Ankit Verma is a skilled orthopedic surgeon known for treating joint and bone injuries with precision.",
   },
   {
     id: "10",
     name: "Dr. Priya Desai",
     specialization: "ENT Specialist",
     experience: 11,
     fees: 480,
     rating: 4.7,
     location: "Pune, India",
     availableDays: ["Tuesday", "Thursday", "Saturday"],
     timeSlots: ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM"],
     photo: "/doctors/female5.avif",
     bio: "Dr. Priya Desai is a reputed ENT specialist providing care for sinus, throat, and ear-related issues.",
   },
   {
     id: "11",
     name: "Dr. Aisha Khan",
     specialization: "Gynecologist",
     experience: 13,
     fees: 520,
     rating: 4.9,
     location: "Kolkata, India",
     availableDays: ["Monday", "Wednesday", "Thursday"],
     timeSlots: ["10:00 AM", "12:00 PM", "02:30 PM", "04:30 PM"],
     photo: "/doctors/female6.jpg", 
     bio: "Dr. Aisha Khan is a leading gynecologist specializing in women's reproductive health and wellness with over 13 years of expertise.",
   },
 ];


  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setDoctors(mockDoctors);
      setFilteredDoctors(mockDoctors);
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialization !== "all") {
      filtered = filtered.filter(
        (doctor) => doctor.specialization === selectedSpecialization
      );
    }

    if (selectedDay !== "any") {
      filtered = filtered.filter((doctor) =>
        doctor.availableDays.includes(selectedDay)
      );
    }

    setFilteredDoctors(filtered);
  }, [searchTerm, selectedSpecialization, selectedDay, doctors]);

  const specializations = [
    ...new Set(doctors.map((doctor) => doctor.specialization)),
  ];
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Find Doctors
          </h1>
          <p className="text-muted-foreground">
            Book appointments with verified healthcare professionals
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 p-6 bg-card rounded-lg shadow-soft border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search doctors or specializations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select
              value={selectedSpecialization}
              onValueChange={setSelectedSpecialization}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specializations</SelectItem>
                {specializations.map((spec) => (
                  <SelectItem key={spec} value={spec}>
                    {spec}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedDay} onValueChange={setSelectedDay}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Day</SelectItem>
                {days.map((day) => (
                  <SelectItem key={day} value={day}>
                    {day}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-muted-foreground">
            {filteredDoctors.length} doctor
            {filteredDoctors.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Doctors Grid */}
        {/* New doctors grid using reusable component */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No doctors found matching your criteria.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setSelectedSpecialization("all");
                setSelectedDay("any");
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

const getNext7Days = () => {
  const today = new Date();
  const dates = [];

  for (let i = 1; i <= 7; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    dates.push({
      label: nextDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      value: nextDate.toISOString().split("T")[0], // YYYY-MM-DD
    });
  }

  return dates;
};

export default DoctorsListPage;
