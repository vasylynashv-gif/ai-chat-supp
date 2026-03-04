"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { ChatFAB } from '@/components/chat-fab';
import { authService } from '@/lib/auth';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { User, LogOut, Heart, Shield, Clock, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { DottedMap } from '@/components/ui/dotted-map';
import { Particles } from '@/components/ui/particles';
import { Marquee } from '@/components/ui/marquee';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { cn } from '@/lib/utils';

interface ClinicInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  services: string[];
  doctors: string[];
  timings: string;
  description: string;
}



export default function Home() {
  const [clinicInfo, setClinicInfo] = useState<ClinicInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();




  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
    
    // Mock clinic info - in real app this would come from API
    setClinicInfo({
      name: 'HealthCare Plus Clinic',
      address: '123 Medical Center Drive, Health City, HC 12345',
      phone: '+1 (555) 123-4567',
      email: 'info@healthcareplus.com',
      services: [
        'General Medicine',
        'Pediatrics',
        'Cardiology',
        'Dermatology',
        'Orthopedics',
        'Mental Health',
        'Preventive Care',
        'Emergency Care'
      ],
      doctors: [
        'Dr. Sarah Johnson - General Medicine',
        'Dr. Michael Chen - Cardiology',
        'Dr. Emily Rodriguez - Pediatrics',
        'Dr. David Thompson - Orthopedics',
        'Dr. Lisa Wang - Dermatology'
      ],
      timings: 'Monday-Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 4:00 PM, Sunday: Closed',
      description: 'HealthCare Plus Clinic is a comprehensive medical facility providing quality healthcare services to our community.'
    });
  }, []);



  if (!clinicInfo) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const testimonials = [
    { name: "Sarah M.", text: "Excellent care and friendly staff!" },
    { name: "John D.", text: "Quick appointments and professional service." },
    { name: "Maria L.", text: "The AI assistant helped me book easily." },
    { name: "David R.", text: "Modern facility with caring doctors." },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <Particles
        className="absolute inset-0"
        quantity={100}
        ease={80}
        color="#3b82f6"
        refresh
      />
      
      {/* Header */}
      <header className="border-b backdrop-blur-sm bg-background/80 relative z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">{clinicInfo.name}</h1>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuItem onClick={() => router.push('/admin')}>
                    <User className="mr-2 h-4 w-4" />
                    Admin Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    authService.logout();
                    setIsAuthenticated(false);
                  }}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="outline" asChild>
                <a href="/login">Login</a>
              </Button>
            )}
            <AnimatedThemeToggler />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to {clinicInfo.name}
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {clinicInfo.description} Experience modern healthcare with our AI-powered assistant.
            </p>
            <div className="flex justify-center items-center gap-8 mb-12">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span className="text-sm font-medium">Compassionate Care</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium">Safe & Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                <span className="text-sm font-medium">24/7 AI Support</span>
              </div>
            </div>
            <div className="relative w-96 h-64 mx-auto">
              <DottedMap
                height={250}
                width={400}
                className="text-blue-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Services</h3>
            <p className="text-muted-foreground">Comprehensive healthcare services for you and your family</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {clinicInfo.services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">{service}</h4>
                  <p className="text-sm text-muted-foreground">Professional care with modern equipment</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">What Our Patients Say</h3>
          </div>
          <div className="relative overflow-hidden">
            <Marquee pauseOnHover className="[--duration:20s]">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="mx-4 w-80">
                  <CardContent className="p-6">
                    <p className="text-sm mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                    <p className="font-semibold text-sm">- {testimonial.name}</p>
                  </CardContent>
                </Card>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="backdrop-blur-sm bg-background/80">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold flex items-center gap-2">
                        <Users className="h-4 w-4" /> Address
                      </h4>
                      <p className="text-muted-foreground">{clinicInfo.address}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Phone</h4>
                      <p className="text-muted-foreground">{clinicInfo.phone}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <p className="text-muted-foreground">{clinicInfo.email}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Hours
                      </h4>
                      <p className="text-muted-foreground">{clinicInfo.timings}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Expert Doctors</h3>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clinicInfo.doctors.map((doctor, index) => {
                const doctorName = doctor.split(' - ')[0];
                const specialty = doctor.split(' - ')[1];
                const initials = doctorName.split(' ').filter(name => name !== 'Dr.').map(name => name.charAt(0)).join('');
                return (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{doctorName}</p>
                        <p className="text-xs text-muted-foreground">{specialty}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChatFAB />
    </div>
  );
}
