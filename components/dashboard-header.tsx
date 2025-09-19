import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Search, Menu } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Navigation */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AC</span>
              </div>
              <span className="text-xl font-bold text-foreground">Alumni Connect</span>
            </div>

            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Dashboard
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Network
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Events
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Mentorship
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Careers
              </a>
            </nav>
          </div>

          {/* Search & User Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-secondary rounded-full"></span>
            </Button>

            <Avatar>
              <AvatarImage src="/professional-woman-diverse.png" alt="Sarah Johnson" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
