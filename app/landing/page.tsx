import { DashboardHeader } from "@/components/dashboard-header"
import { StatsOverview } from "@/components/stats-overview"
import { QuickActions } from "@/components/quick-actions"
import { RecentActivity } from "@/components/recent-activity"
import { UpcomingEvents } from "@/components/upcoming-events"
import { AlumniSpotlight } from "@/components/alumni-spotlight"
import { MentorshipOpportunities } from "@/components/mentorship-opportunities"

export default function AlumniDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section & Stats */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Welcome back, Sarah!</h1>
            <p className="text-lg text-muted-foreground">Stay connected with your alma mater community</p>
          </div>
          <StatsOverview />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            <RecentActivity />
            <MentorshipOpportunities />
          </div>

          {/* Right Column - Events & Spotlight */}
          <div className="space-y-8">
            <UpcomingEvents />
            <AlumniSpotlight />
          </div>
        </div>
      </main>
    </div>
  )
}
