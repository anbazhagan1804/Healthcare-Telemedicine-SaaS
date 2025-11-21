import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, ShieldCheck, Stethoscope, Users, Brain, Clock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-background to-muted/50">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
              New: TeleMed Pro Integration
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Healthcare Reimagined. <br /> Connected. Secure.
            </h1>
            <p className="text-xl text-muted-foreground max-w-[600px]">
              VitalHub unifies patient care, practice management, and remote diagnosis into one secure platform. Experience the future of medicine today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">Start Free Trial</Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">View Demo</Button>
              </Link>
            </div>
            <div className="pt-8 flex items-center justify-center gap-8 text-muted-foreground grayscale opacity-70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-sm font-medium">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="text-sm font-medium">10k+ Providers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Comprehensive Care Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From practice management to AI-driven diagnostics, our suite of tools empowers healthcare providers to deliver better outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <Activity className="h-10 w-10 text-primary mb-2" />
                <CardTitle>CareSync</CardTitle>
                <CardDescription>Clinic Practice Management</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Streamline appointments, billing, and patient records with our intuitive practice management system designed for modern clinics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-secondary">
              <CardHeader>
                <Brain className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>DiagnosticAI</CardTitle>
                <CardDescription>Remote Diagnosis Support</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Leverage advanced AI algorithms to assist in early detection and diagnosis, providing a second opinion you can trust.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <Stethoscope className="h-10 w-10 text-accent-foreground mb-2" />
                <CardTitle>TeleMed Pro</CardTitle>
                <CardDescription>Virtual Consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Connect with patients anywhere through secure, high-definition video consultations integrated directly into the EHR.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <Clock className="h-10 w-10 text-primary mb-2" />
                <CardTitle>PatienceFlow</CardTitle>
                <CardDescription>Patient Journey Tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Monitor patient progress from intake to recovery with automated follow-ups and engagement tools.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-secondary">
              <CardHeader>
                <ShieldCheck className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>MediConnect</CardTitle>
                <CardDescription>Secure Provider Network</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Collaborate securely with specialists and other providers within a compliant, encrypted network.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <Activity className="h-10 w-10 text-accent-foreground mb-2" />
                <CardTitle>HealthPulse</CardTitle>
                <CardDescription>Real-time Vitals Monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Integrate with wearable devices to track patient vitals in real-time and receive alerts for anomalies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust/Testimonials Section */}
      <section id="testimonials" className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Trusted by Leading Providers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of healthcare professionals who rely on VitalHub for their daily operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-background/60 backdrop-blur">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  <p className="text-lg italic text-muted-foreground">
                    "VitalHub has transformed how we manage our clinic. The CareSync integration saved us hours of administrative work every week."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                      JD
                    </div>
                    <div>
                      <p className="font-semibold">Dr. James Doe</p>
                      <p className="text-sm text-muted-foreground">Cardiologist, City Heart Center</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/60 backdrop-blur">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  <p className="text-lg italic text-muted-foreground">
                    "The DiagnosticAI features are incredible. It's like having a second pair of eyes on every case. Highly recommended."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
                      AS
                    </div>
                    <div>
                      <p className="font-semibold">Dr. Sarah Smith</p>
                      <p className="text-sm text-muted-foreground">General Practitioner, WellnessIO</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            Ready to Modernize Your Practice?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Start your free 30-day trial today. No credit card required.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-primary font-bold">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
