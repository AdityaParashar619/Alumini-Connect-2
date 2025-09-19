import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, MessageSquare, Briefcase, Heart, UserPlus } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Find Alumni",
      description: "Connect with fellow graduates",
      icon: Users,
      color: "bg-primary text-primary-foreground",
    },
    {
      title: "Join Event",
      description: "Attend upcoming gatherings",
      icon: Calendar,
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Start Discussion",
      description: "Share ideas with community",
      icon: MessageSquare,
      color: "bg-accent text-accent-foreground",
    },
    {
      title: "Post Job",
      description: "Share career opportunities",
      icon: Briefcase,
      color: "bg-primary text-primary-foreground",
    },
    {
      title: "Make Donation",
      description: "Support your alma mater",
      icon: Heart,
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Become Mentor",
      description: "Guide current students",
      icon: UserPlus,
      color: "bg-accent text-accent-foreground",
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted bg-transparent"
            >
              <div className={`p-2 rounded-lg ${action.color}`}>
                <action.icon className="h-5 w-5" />
              </div>
              <div className="text-center">
                <p className="font-medium text-sm">{action.title}</p>
                <p className="text-xs text-muted-foreground">{action.description}</p>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
