import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/layout/Navbar";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  MessageSquare,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

// Dummy doctor list (must match Book page ids)
const mockDoctors = [
  { id: "1", name: "Dr. Sarah Wilson" },
  { id: "2", name: "Dr. Michael Chen" },
  { id: "3", name: "Dr. Emily Rodriguez" },
  { id: "4", name: "Dr. James Thompson" },
  { id: "5", name: "Dr. Clara Evans" },
  { id: "6", name: "Dr. Aisha Patel" },
];

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Load from localStorage and update completed ones
  useEffect(() => {
    setIsLoading(true);
    const stored = localStorage.getItem("appointments");
    const data = stored ? JSON.parse(stored) : [];

    const now = new Date();
    const updated = data.map((apt) => {
      const aptDate = new Date(`${apt.date} ${apt.time}`);
      if (apt.status === "upcoming" && aptDate < now) {
        return { ...apt, status: "completed" };
      }
      return apt;
    });

    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setIsLoading(false);
  }, []);

  const handleCancel = (id) => {
    const updated = appointments.map((apt) =>
      apt.id === id ? { ...apt, status: "cancelled" } : apt
    );
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const handleContactDoctor = () => {
    toast({
      title: "Demo Site",
      description:
        "😄 This is a demo website by Santosh Reddy. No real contact numbers here!",
    });
  };

  const handleBookAgain = (name) => {
    const doctor = mockDoctors.find((d) => d.name === name);
    if (doctor?.id) {
      navigate(`/book/${doctor.id}`);
    } else {
      toast({
        title: "Doctor Not Found",
        description: "We couldn't find this doctor for booking again.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const filterAppointments = (status) => {
    if (status === "all") return appointments;
    return appointments.filter((a) => a.status === status);
  };

  const upcoming = filterAppointments("upcoming");
  const completed = filterAppointments("completed");
  const cancelled = filterAppointments("cancelled");

  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const AppointmentCard = ({ appointment }) => (
    <Card className="hover:shadow-medium transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{appointment.doctorName}</CardTitle>
            <CardDescription className="font-medium text-primary">
              {appointment.doctorSpecialization}
            </CardDescription>
          </div>
          <Badge className={getStatusColor(appointment.status)}>
            {appointment.status.charAt(0).toUpperCase() +
              appointment.status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formatDate(appointment.date)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{appointment.time}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{appointment.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <span className="font-semibold text-primary">
              ${appointment.fees}
            </span>
          </div>
        </div>

        {appointment.symptoms && (
          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-start space-x-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium mb-1">Symptoms/Notes</p>
                <p className="text-sm text-muted-foreground">
                  {appointment.symptoms}
                </p>
              </div>
            </div>
          </div>
        )}

        {appointment.status === "upcoming" && (
          <div className="flex space-x-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={handleContactDoctor}
            >
              <Phone className="h-4 w-4 mr-2" />
              Contact Doctor
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              Reschedule
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleCancel(appointment.id)}
            >
              Cancel
            </Button>
          </div>
        )}

        {appointment.status === "completed" && (
          <div className="flex space-x-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1">
              View Report
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => handleBookAgain(appointment.doctorName)}
            >
              Book Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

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
            My Appointments
          </h1>
          <p className="text-muted-foreground">
            Manage your healthcare appointments
          </p>
        </div>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-4 mb-8">
            <TabsTrigger value="upcoming">
              Upcoming ({upcoming.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completed.length})
            </TabsTrigger>
            <TabsTrigger value="cancelled">
              Cancelled ({cancelled.length})
            </TabsTrigger>
            <TabsTrigger value="all">All ({appointments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            {upcoming.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {upcoming.map((a) => (
                  <AppointmentCard key={a.id} appointment={a} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No upcoming appointments
                </h3>
                <p className="text-muted-foreground mb-4">
                  Book your first appointment with a doctor
                </p>
                <Button onClick={() => navigate("/doctors")}>
                  Book Appointment
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            {completed.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {completed.map((a) => (
                  <AppointmentCard key={a.id} appointment={a} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No completed appointments
                </h3>
              </div>
            )}
          </TabsContent>

          <TabsContent value="cancelled" className="space-y-6">
            {cancelled.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {cancelled.map((a) => (
                  <AppointmentCard key={a.id} appointment={a} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No cancelled appointments
                </h3>
              </div>
            )}
          </TabsContent>

          <TabsContent value="all" className="space-y-6">
            {appointments.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {appointments.map((a) => (
                  <AppointmentCard key={a.id} appointment={a} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No appointments found
                </h3>
                <Button onClick={() => navigate("/doctors")}>
                  Book Appointment
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AppointmentsPage;
