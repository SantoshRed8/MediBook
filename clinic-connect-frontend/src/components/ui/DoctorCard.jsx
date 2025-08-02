// src/components/DoctorCard.jsx

import { Calendar, MapPin, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Link } from "react-router-dom"

const DoctorCard = ({ doctor }) => {
  return (
    <Card className="overflow-hidden bg-white shadow-md hover:shadow-lg transition-all duration-300 border rounded-2xl">
      <div className="flex flex-col">
        {/* Doctor photo */}
        <img src={doctor.photo} alt={doctor.name} />

        <CardHeader className="pb-2 pt-4 px-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl font-semibold">
                {doctor.name}
              </CardTitle>
              <CardDescription className="text-primary font-medium">
                {doctor.specialization}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{doctor.rating}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-4 pb-4 space-y-4 text-sm">
          <div className="flex items-center text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{doctor.location}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Experience</span>
            <span className="font-medium">{doctor.experience} years</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Consultation Fee</span>
            <span className="text-primary font-semibold">${doctor.fees}</span>
          </div>

          <div>
            <p className="text-muted-foreground mb-1">Available Days</p>
            <div className="flex flex-wrap gap-1">
              {doctor.availableDays.slice(0, 3).map((day) => (
                <Badge key={day} variant="secondary" className="text-xs">
                  {day.slice(0, 3)}
                </Badge>
              ))}
              {doctor.availableDays.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{doctor.availableDays.length - 3}
                </Badge>
              )}
            </div>
          </div>

          <Link to={`/book/${doctor.id}`}>
            <Button className="w-full mt-4 bg-gradient-primary">
              <Calendar className="mr-2 h-4 w-4" />
              Book Appointment
            </Button>
          </Link>
        </CardContent>
      </div>
    </Card>
  );
}

export default DoctorCard
