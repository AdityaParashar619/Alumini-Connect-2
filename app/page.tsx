import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Award, ArrowRight, Star, Quote, Heart, Globe, Handshake } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">AC</span>
            </div>
            <span className="text-xl font-serif font-bold text-foreground">Alumni Connect</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#community" className="text-muted-foreground hover:text-foreground transition-colors">
              Community
            </Link>
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/signin">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Join Community</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-card/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/diverse-group-of-alumni-networking-at-university-c.jpg" alt="Alumni networking" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <Badge variant="secondary" className="mb-6">
            <Heart className="w-4 h-4 mr-2" />
            Free Community Platform
          </Badge>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            Reconnect. Collaborate. Thrive Together.
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Join a vibrant community of alumni building meaningful connections, sharing opportunities, and supporting
            each other's journey through our free networking platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8">
                <Globe className="mr-2 h-5 w-5" />
                Join Our Community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#community">
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Users className="mr-2 h-5 w-5" />
                Explore Community
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
              Everything You Need to Stay Connected
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful tools designed to strengthen alumni relationships and foster lifelong connections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/professional-alumni-directory-interface-with-diver.jpg"
                    alt="Alumni Directory"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Users className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Alumni Directory</CardTitle>
                <CardDescription>
                  Connect with classmates and fellow alumni through our comprehensive searchable directory.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/alumni-reunion-event-with-people-networking-and-ce.jpg"
                    alt="Events & Reunions"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Calendar className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Events & Reunions</CardTitle>
                <CardDescription>
                  Stay updated on alumni events, reunions, and networking opportunities in your area.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/mentor-and-mentee-having-coffee-discussion-in-mode.jpg"
                    alt="Mentorship Programs"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Handshake className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Mentorship Programs</CardTitle>
                <CardDescription>
                  Give back by mentoring current students or connect with experienced professionals.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/career-fair-with-professionals-discussing-opportun.jpg"
                    alt="Career Opportunities"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Award className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Career Opportunities</CardTitle>
                <CardDescription>
                  Access exclusive job postings and career advancement opportunities from fellow alumni.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/diverse-group-of-alumni-in-discussion-circle-shari.jpg"
                    alt="Alumni Groups"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Users className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Alumni Groups</CardTitle>
                <CardDescription>
                  Join interest-based groups and regional chapters to connect with like-minded alumni.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="relative mb-4">
                  <img
                    src="/alumni-volunteering-and-giving-back-to-university-.jpg"
                    alt="Giving Back"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Heart className="absolute top-2 right-2 h-8 w-8 text-primary bg-white rounded-full p-1" />
                </div>
                <CardTitle className="font-serif">Community Support</CardTitle>
                <CardDescription>
                  Support your alma mater through volunteering and student support programs.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">What Our Community Says</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of alumni who've found their tribe in our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  "Alumni Connect helped me find my dream job through connections I made with fellow graduates. The
                  networking opportunities are incredible!"
                </p>
                <div className="flex items-center">
                  <img src="/professional-woman-smiling-headshot.png" alt="Sarah Johnson" className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <p className="font-semibold text-foreground">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Class of 2018, Marketing Director</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  "The mentorship program connected me with an amazing mentor who guided my career transition. I'm now
                  paying it forward by mentoring others."
                </p>
                <div className="flex items-center">
                  <img src="/professional-asian-man-smiling-headshot.jpg" alt="Michael Chen" className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <p className="font-semibold text-foreground">Michael Chen</p>
                    <p className="text-sm text-muted-foreground">Class of 2015, Software Engineer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  "I love staying connected with my classmates and attending local alumni events. It's like having a
                  professional family wherever I go."
                </p>
                <div className="flex items-center">
                  <img src="/professional-latina-woman-headshot.png" alt="Emily Rodriguez" className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <p className="font-semibold text-foreground">Emily Rodriguez</p>
                    <p className="text-sm text-muted-foreground">Class of 2012, Consultant</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/university-campus-with-graduates-celebrating-toget.jpg" alt="University campus" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold mb-4">Ready to Reconnect?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our free community of alumni who are building meaningful connections and supporting each other's
            growth.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              <Heart className="mr-2 h-5 w-5" />
              Join Our Community Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">AC</span>
                </div>
                <span className="text-xl font-serif font-bold text-foreground">Alumni Connect</span>
              </div>
              <p className="text-muted-foreground">
                A free community platform connecting alumni worldwide through meaningful relationships and
                opportunities.
              </p>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-foreground mb-4">Platform</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#community" className="hover:text-foreground transition-colors">
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#community" className="hover:text-foreground transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-foreground mb-4">About</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#about" className="hover:text-foreground transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Mission
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Alumni Connect. A free community platform for all.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
