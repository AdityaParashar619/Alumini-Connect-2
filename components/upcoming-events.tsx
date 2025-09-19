import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users } from "lucide-react"

export function UpcomingEvents() {
  const events = [
    {
      title: "Alumni Networking Mixer",
      date: "March 15, 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Downtown Conference Center",
      attendees: 127,
      type: "Networking",
    },
    {
      title: "Career Development Workshop",
      date: "March 22, 2024",
      time: "2:00 PM - 4:00 PM",
      location: "Virtual Event",
      attendees: 89,
      type: "Professional",
    },
    {
      title: "Annual Alumni Gala",
      date: "April 5, 2024",
      time: "7:00 PM - 11:00 PM",
      location: "Grand Ballroom Hotel",
      attendees: 245,
      type: "Social",
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-card-foreground">{event.title}</h3>
                <span className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded-full mt-1">
                  {event.type}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {event.date} • {event.time}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>{event.attendees} attending</span>
              </div>
            </div>

            <Button size="sm" className="w-full">
              RSVP Now
            </Button>
          </div>
        ))}

        <Button variant="outline" className="w-full bg-transparent">
          View All Events
        </Button>
      </CardContent>
    </Card>
  )
}
