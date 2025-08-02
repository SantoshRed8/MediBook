import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";
import { Calendar, Clock, MapPin, Star, MessageSquare } from "lucide-react";

const BookAppointmentPage = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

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
      bio: "Dr. Sarah Wilson is a board-certified cardiologist with over 12 years of experience...",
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
      bio: "Dr. Michael Chen is a leading dermatologist...",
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
      bio: "Dr. Emily Rodriguez is a top pediatrician...",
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
      bio: "Dr. James Thompson is a skilled orthopedic specialist...",
      photo: "/doctors/male3.avif", // ✅ same image reused for now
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
      photo: "/doctors/female2.avif", // ✅ replace with your actual file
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
    const found = mockDoctors.find((doc) => doc.id === doctorId);
    setTimeout(() => {
      setDoctor(found || null);
      setIsLoading(false);
    }, 500);
  }, [doctorId]);

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      if (doctor?.availableDays.includes(dayName)) {
        dates.push({
          date: date.toISOString().split("T")[0],
          display: date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
        });
      }
    }
    return dates;
  };

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select both date and time for your appointment.",
        variant: "destructive",
      });
      return;
    }

    setIsBooking(true);

    try {
      const newAppointment = {
        id: Date.now().toString(),
        doctorName: doctor.name,
        doctorSpecialization: doctor.specialization,
        date: selectedDate,
        time: selectedTime,
        location: doctor.location,
        fees: doctor.fees,
        symptoms: symptoms,
        status: "upcoming",
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem("appointments")) || [];
      const updated = [...existing, newAppointment];
      localStorage.setItem("appointments", JSON.stringify(updated));

      toast({
        title: "Appointment Booked!",
        description: `Your appointment with ${doctor.name} is confirmed for ${selectedDate} at ${selectedTime}.`,
      });

      navigate("/appointments");
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Unable to book appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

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

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Doctor Not Found
          </h1>
          <Button onClick={() => navigate("/doctors")}>Back to Doctors</Button>
        </div>
      </div>
    );
  }

  const availableDates = getAvailableDates();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate("/doctors")}>
          ← Back to Doctors
        </Button>

        <h1 className="text-3xl font-bold mt-4 mb-6">Book Appointment</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Profile Card */}
          <Card className="lg:col-span-1 border-0 shadow-md backdrop-blur-md bg-card/80">
            <CardHeader>
              <div className="flex items-center gap-4">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full border object-cover"
                />
                <div>
                  <CardTitle>{doctor.name}</CardTitle>
                  <CardDescription>{doctor.specialization}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm flex justify-between">
                <span>Experience:</span>
                <span>{doctor.experience} yrs</span>
              </div>
              <div className="text-sm flex justify-between">
                <span>Rating:</span>
                <span className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                  {doctor.rating}
                </span>
              </div>
              <div className="text-sm flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                {doctor.location}
              </div>
              <div>
                <h4 className="font-semibold mt-2">About</h4>
                <p className="text-muted-foreground text-sm">{doctor.bio}</p>
              </div>
              <div className="font-semibold pt-2 border-t">
                Consultation Fee: ${doctor.fees}
              </div>
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card className="lg:col-span-2 border-0 shadow-md backdrop-blur-md bg-card/80">
            <CardHeader>
              <CardTitle>
                <Calendar className="inline-block h-5 w-5 mr-2" />
                Select Date & Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Available Dates</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {availableDates.map(({ date, display }) => (
                    <Button
                      key={date}
                      variant={selectedDate === date ? "default" : "outline"}
                      onClick={() => setSelectedDate(date)}
                      className="h-10"
                    >
                      {display}
                    </Button>
                  ))}
                </div>
              </div>

              {selectedDate && (
                <div>
                  <Label>Available Times</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                    {doctor.timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        onClick={() => setSelectedTime(time)}
                        className="h-10"
                      >
                        <Clock className="h-4 w-4 mr-1" />
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="symptoms" className="mb-1 block">
                  <MessageSquare className="inline h-4 w-4 mr-1" />
                  Symptoms/Notes (optional)
                </Label>
                <Textarea
                  id="symptoms"
                  rows={4}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Briefly describe your symptoms or reason for visit"
                />
              </div>

              {selectedDate && selectedTime && (
                <div className="p-4 rounded bg-muted">
                  <p className="font-medium">Appointment Summary</p>
                  <ul className="text-sm mt-2 space-y-1">
                    <li>
                      <strong>Date:</strong>{" "}
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </li>
                    <li>
                      <strong>Time:</strong> {selectedTime}
                    </li>
                    <li>
                      <strong>Fee:</strong> ${doctor.fees}
                    </li>
                  </ul>
                </div>
              )}

              <Button
                onClick={handleBookAppointment}
                disabled={!selectedDate || !selectedTime || isBooking}
                className="w-full h-12"
              >
                {isBooking
                  ? "Booking..."
                  : `Book Appointment - $${doctor.fees}`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentPage;
