import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Warehouse, 
  Calendar, 
  QrCode, 
  BarChart3, 
  Clock, 
  Users, 
  CheckCircle,
  ArrowRight,
  Truck,
  Shield,
  Zap
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-foreground mb-6 animate-fade-in-up">
              Streamline Your Warehouse
              <span className="text-primary block">Dock Operations</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in-up">
              Replace phone calls, emails, and spreadsheets with a single synchronized system 
              for scheduling, tracking, and reporting warehouse dock visits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
              <Button size="lg" className="dockflow-button-primary">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Everything You Need to Manage Dock Operations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From carrier booking to real-time tracking, DockFlow provides all the tools 
              your warehouse team needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Smart Scheduling</CardTitle>
                <CardDescription>
                  Automated slot management with conflict detection and capacity optimization.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>QR Check-in</CardTitle>
                <CardDescription>
                  Instant gate check-in with QR codes and real-time status updates.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Analytics</CardTitle>
                <CardDescription>
                  Live dashboards with KPIs, detention tracking, and utilization reports.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Carrier Portal</CardTitle>
                <CardDescription>
                  Self-service booking portal for carriers with no login required.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Secure & Compliant</CardTitle>
                <CardDescription>
                  Enterprise-grade security with audit trails and compliance reporting.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="dockflow-card dockflow-card-hover animate-fade-in-up">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Easy Integration</CardTitle>
                <CardDescription>
                  Connect with your existing TMS, WMS, and ERP systems seamlessly.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How DockFlow Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get up and running in minutes with our simple 3-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in-up">
              <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Carriers Book Slots
              </h3>
              <p className="text-muted-foreground">
                Carriers use your public booking link to select available dock slots 
                and provide cargo details.
              </p>
            </div>

            <div className="text-center animate-fade-in-up">
              <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Real-time Tracking
              </h3>
              <p className="text-muted-foreground">
                Your team monitors arrivals, assigns ramps, and tracks progress 
                through the live dashboard.
              </p>
            </div>

            <div className="text-center animate-fade-in-up">
              <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Analytics & Reports
              </h3>
              <p className="text-muted-foreground">
                Generate detailed reports on utilization, detention, and performance 
                for continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Dock Operations?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of warehouses already using DockFlow to streamline their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Warehouse className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">DockFlow</span>
              </div>
              <p className="text-muted-foreground">
                Streamlining warehouse dock operations for modern logistics.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/features" className="hover:text-foreground">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
                <li><Link to="/integrations" className="hover:text-foreground">Integrations</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/about" className="hover:text-foreground">About</Link></li>
                <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-foreground">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/help" className="hover:text-foreground">Help Center</Link></li>
                <li><Link to="/docs" className="hover:text-foreground">Documentation</Link></li>
                <li><Link to="/status" className="hover:text-foreground">Status</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 DockFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
