import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function AlumniSpotlight() {
  const spotlightAlumni = [
    {
      name: "Dr. Jennifer Walsh",
      class: "Class of '98",
      title: "Chief Medical Officer",
      company: "Global Health Initiative",
      avatar: "/professional-doctor-woman.jpg",
      initials: "JW",
      achievement: "Leading COVID-19 research breakthrough",
      tags: ["Medicine", "Research", "Leadership"],
    },
    {
      name: "Marcus Thompson",
      class: "Class of '05",
      title: "Founder & CEO",
      company: "EcoTech Solutions",
      avatar: "/professional-entrepreneur-man.jpg",
      initials: "MT",
      achievement: "Raised $50M Series B for sustainable technology",
      tags: ["Entrepreneurship", "Sustainability", "Tech"],
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Alumni Spotlight</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {spotlightAlumni.map((alumni, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-start space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                <AvatarFallback>{alumni.initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div>
                  <h3 className="font-semibold text-card-foreground">{alumni.name}</h3>
                  <p className="text-sm text-muted-foreground">{alumni.class}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-card-foreground">{alumni.title}</p>
                  <p className="text-sm text-muted-foreground">{alumni.company}</p>
                </div>

                <p className="text-sm text-card-foreground">{alumni.achievement}</p>

                <div className="flex flex-wrap gap-1">
                  {alumni.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Button variant="outline" size="sm" className="w-full bg-transparent">
              Connect
            </Button>
          </div>
        ))}

        <Button variant="outline" className="w-full bg-transparent">
          View More Alumni
        </Button>
      </CardContent>
    </Card>
  )
}
