import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Briefcase, Users } from "lucide-react"

export function MentorshipOpportunities() {
  const opportunities = [
    {
      title: "Computer Science Career Guidance",
      description: "Help current CS students navigate their career paths in tech industry",
      students: 12,
      commitment: "2 hours/month",
      skills: ["Software Development", "Career Planning", "Interview Prep"],
      icon: GraduationCap,
    },
    {
      title: "Entrepreneurship Mentoring",
      description: "Guide aspiring entrepreneurs through startup challenges and business development",
      students: 8,
      commitment: "3 hours/month",
      skills: ["Business Strategy", "Fundraising", "Leadership"],
      icon: Briefcase,
    },
    {
      title: "Alumni Peer Mentoring",
      description: "Support recent graduates transitioning into their professional careers",
      students: 15,
      commitment: "1 hour/month",
      skills: ["Professional Development", "Networking", "Work-Life Balance"],
      icon: Users,
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Mentorship Opportunities</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {opportunities.map((opportunity, index) => (
          <div key={index} className="border border-border rounded-lg p-4 space-y-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <opportunity.icon className="h-5 w-5 text-primary" />
              </div>

              <div className="flex-1 space-y-2">
                <h3 className="font-semibold text-card-foreground">{opportunity.title}</h3>
                <p className="text-sm text-muted-foreground">{opportunity.description}</p>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{opportunity.students} students interested</span>
                  <span>•</span>
                  <span>{opportunity.commitment} commitment</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {opportunity.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" className="flex-1">
                Become Mentor
              </Button>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full bg-transparent">
          View All Opportunities
        </Button>
      </CardContent>
    </Card>
  )
}
