import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast, Toaster } from "sonner";
import { Target, Users, Zap, TrendingUp, ArrowRight, Menu, X } from "lucide-react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll be in touch soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Toaster position="top-center" richColors />

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-6">
          <nav className="flex items-center justify-between h-16">
            <div className="text-2xl font-display font-bold text-primary">
              Vantage
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8 font-body">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>

            <Button
              onClick={() => scrollToSection("contact")}
              className="hidden md:inline-flex font-body"
            >
              Get Started
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </nav>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <ul className="flex flex-col gap-4 font-body">
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
                  >
                    Contact
                  </button>
                </li>
                <li className="pt-2">
                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="w-full font-body"
                  >
                    Get Started
                  </Button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-none text-balance">
                  Strategy
                  <br />
                  <span className="text-primary">Meets</span>
                  <br />
                  Execution
                </h1>
                <p className="text-xl md:text-2xl font-body text-muted-foreground max-w-xl text-balance">
                  We don't just plan. We deliver. Transform your business with
                  strategic consulting that drives real results.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                  className="text-lg font-body group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("services")}
                  className="text-lg font-body"
                >
                  Explore Services
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 via-accent/20 to-secondary rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] opacity-50"></div>
                <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-accent/30 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-xl font-body text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive solutions designed to accelerate your growth and
              strengthen your competitive advantage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-display">
                  Strategic Planning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground">
                  Data-driven strategies that align with your vision and market
                  realities. We map the path from where you are to where you
                  need to be.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl font-display">
                  Team Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground">
                  Build high-performing teams that execute with precision.
                  Talent optimization, culture building, and leadership
                  coaching.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-display">
                  Digital Transformation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground">
                  Modernize operations without disruption. Technology adoption,
                  process automation, and change management that sticks.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl font-display">
                  Growth Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground">
                  Sustainable growth frameworks. Market expansion, revenue
                  optimization, and scalable systems that support long-term
                  success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-display font-bold">
                We Turn Plans Into Reality
              </h2>
              <div className="space-y-4 font-body text-lg text-muted-foreground">
                <p>
                  Founded on the belief that strategy without execution is just
                  expensive paperwork, Vantage exists to bridge the gap between
                  vision and results.
                </p>
                <p>
                  We partner with ambitious organizations that refuse to settle
                  for incremental improvement. Our approach combines rigorous
                  analysis with hands-on implementation support — we stay until
                  the work is done.
                </p>
                <p>
                  Over the past decade, we've helped companies across industries
                  navigate complex transformations, from startups scaling to
                  enterprise to established firms reinventing themselves for new
                  markets.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-2xl font-display">
                    Our Mission
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground">
                    To empower organizations with strategies they can actually
                    execute, and the support to see them through to measurable
                    outcomes.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-2xl font-display">
                    Our Approach
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground">
                    We don't believe in one-size-fits-all frameworks. Every
                    engagement begins with deep listening, then proceeds with
                    custom solutions tailored to your context and constraints.
                  </p>
                </CardContent>
              </Card>

              <div className="bg-secondary/50 rounded-lg p-8 space-y-3">
                <p className="text-xl font-display italic text-balance">
                  "Strategy without execution is hallucination."
                </p>
                <p className="text-muted-foreground font-body">
                  — Our founding principle
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                Let's Talk
              </h2>
              <p className="text-xl font-body text-muted-foreground text-balance">
                Ready to transform your business? Get in touch and let's explore
                what's possible.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-display">
                  Send us a message
                </CardTitle>
                <CardDescription className="font-body">
                  We typically respond within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body">
                      Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="font-body"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-body">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="font-body"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-body">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project or inquiry..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      rows={6}
                      className="font-body resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full font-body">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold">Vantage</h3>
              <p className="text-muted-foreground font-body text-sm">
                Strategic consulting for transformative growth.
              </p>
            </div>

            <div>
              <h4 className="font-display font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-muted-foreground font-body">
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="hover:text-primary transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="hover:text-primary transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="hover:text-primary transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground font-body">
                <li>Strategic Planning</li>
                <li>Team Development</li>
                <li>Digital Transformation</li>
                <li>Growth Strategy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground font-body">
                <li>contact@vantage.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-muted-foreground font-body">
            <p>
              © 2026. Built with love using{" "}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
