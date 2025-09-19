import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageCircle, Heart, Share2 } from "lucide-react"

export function RecentActivity() {
  const activities = [
    {
      user: "Michael Chen",
      avatar: "/professional-man.png",
      initials: "MC",
      action: "shared a career opportunity",
      content: "Senior Software Engineer position at TechCorp - perfect for recent CS graduates!",
      time: "2 hours ago",
      likes: 12,
      comments: 5,
    },
    {
      user: "Emily Rodriguez",
      avatar: "/professional-woman-diverse.png",
      initials: "ER",
      action: "posted an update",
      content: "Just completed my MBA! Grateful for all the support from our alumni network throughout this journey.",
      time: "5 hours ago",
      likes: 28,
      comments: 8,
    },
    {
      user: "David Park",
      avatar: "/professional-man.png",
      initials: "DP",
      action: "shared an event",
      content:
        "Annual Alumni Gala 2024 - Save the date! March 15th at the Grand Ballroom. Looking forward to seeing everyone!",
      time: "1 day ago",
      likes: 45,
      comments: 12,
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="flex space-x-4">
            <Avatar>
              <AvatarImage src={activity.avatar || "/placeholder.svg"} alt={activity.user} />
              <AvatarFallback>{activity.initials}</AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-card-foreground">{activity.user}</span>
                <span className="text-muted-foreground">{activity.action}</span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{activity.time}</span>
              </div>

              <p className="text-card-foreground">{activity.content}</p>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Heart className="h-4 w-4 mr-1" />
                  {activity.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  {activity.comments}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full bg-transparent">
          View All Activity
        </Button>
      </CardContent>
    </Card>
  )
}
