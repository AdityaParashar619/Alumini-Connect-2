import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, MessageCircle, TrendingUp } from "lucide-react"

export function StatsOverview() {
  const stats = [
    {
      title: "Active Alumni",
      value: "12,847",
      change: "+5.2%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Upcoming Events",
      value: "23",
      change: "+12%",
      icon: Calendar,
      color: "text-secondary",
    },
    {
      title: "New Connections",
      value: "156",
      change: "+8.1%",
      icon: MessageCircle,
      color: "text-accent",
    },
    {
      title: "Career Opportunities",
      value: "89",
      change: "+15%",
      icon: TrendingUp,
      color: "text-primary",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-sm text-green-600">{stat.change} from last month</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
