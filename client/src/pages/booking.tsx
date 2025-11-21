import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { insertAppointmentSchema, type Service } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { CheckCircle2, Clock, IndianRupee, Calendar as CalendarIcon, User, Mail, Phone, Star } from "lucide-react";
import { format } from "date-fns";

const timeSlots = [
  "09:00", "10:00", "11:00", "12:00",
  "14:00", "15:00", "16:00", "17:00", "18:00"
];

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>();
  const [selectedServiceId, setSelectedServiceId] = useState<string>();
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ['/api/services'],
    queryFn: async () => {
      const response = await fetch('/api/services');
      if (!response.ok) throw new Error('Failed to fetch services');
      return response.json();
    },
  });

  const { data: availableSlots, refetch: refetchSlots, isLoading: slotsLoading } = useQuery<{availableSlots: string[], bookedSlots: string[]}>({
    queryKey: ['/api/available-slots', selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '', selectedServiceId],
    queryFn: async () => {
      if (!selectedDate || !selectedServiceId) throw new Error("Date and service required");
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const response = await fetch(`/api/available-slots/${dateStr}/${selectedServiceId}`);
      if (!response.ok) throw new Error('Failed to fetch available slots');
      return response.json();
    },
    enabled: !!selectedDate && !!selectedServiceId,
  });

  // Refetch available slots when date or service changes
  useEffect(() => {
    if (selectedDate && selectedServiceId) {
      refetchSlots();
    }
  }, [selectedDate, selectedServiceId, refetchSlots]);

  const bookingForm = useForm<z.infer<typeof insertAppointmentSchema>>({
    resolver: zodResolver(insertAppointmentSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      serviceId: "",
      appointmentDate: "",
      appointmentTime: "",
    },
  });

  const createAppointmentMutation = useMutation({
    mutationFn: (data: z.infer<typeof insertAppointmentSchema>) =>
      apiRequest("POST", "/api/appointments", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/appointments'] });
      // Invalidate the specific available-slots query for this date and service
      if (selectedDate && selectedServiceId) {
        const dateStr = format(selectedDate, 'yyyy-MM-dd');
        queryClient.invalidateQueries({ 
          queryKey: ['/api/available-slots', dateStr, selectedServiceId] 
        });
      }
      toast({
        title: "Appointment Booked!",
        description: "Your appointment has been successfully confirmed. Check your email for details.",
      });
      navigate("/dashboard");
    },
    onError: (error: Error) => {
      // Handle slot conflict errors specifically
      const message = error.message || "Something went wrong. Please try again.";
      const isConflict = message.includes("409") || message.includes("already booked");
      
      // Refetch available slots if there was a conflict to show updated availability
      if (isConflict && selectedDate && selectedServiceId) {
        const dateStr = format(selectedDate, 'yyyy-MM-dd');
        queryClient.invalidateQueries({ 
          queryKey: ['/api/available-slots', dateStr, selectedServiceId] 
        });
        refetchSlots();
      }
      
      toast({
        title: isConflict ? "Time Slot Unavailable" : "Booking Failed",
        description: isConflict 
          ? "This slot was just booked by someone else. Please select another time."
          : message,
        variant: "destructive",
      });
    },
  });

  const selectedService = services?.find(s => s.id === selectedServiceId);

  const isSlotAvailable = (time: string) => {
    if (!availableSlots) return true;
    return availableSlots.availableSlots.includes(time);
  };

  const handleBooking = (values: z.infer<typeof insertAppointmentSchema>) => {
    if (!selectedDate || !selectedTime || !selectedServiceId) {
      toast({
        title: "Incomplete Selection",
        description: "Please select a service, date, and time slot.",
        variant: "destructive",
      });
      return;
    }

    const appointmentData = {
      ...values,
      serviceId: selectedServiceId,
      appointmentDate: format(selectedDate, 'yyyy-MM-dd'),
      appointmentTime: selectedTime,
    };

    createAppointmentMutation.mutate(appointmentData);
  };

  if (servicesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Pricing Plans Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="secondary" data-testid="badge-pricing-plans">
              Pricing Plans
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Choose Your Path to Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Flexible options to match your commitment level and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {services?.map((service, index) => {
              const isPopular = service.name === "90 Days Transformation";
              return (
                <Card 
                  key={service.id}
                  className={`relative overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 ${
                    isPopular ? 'border-primary shadow-lg shadow-primary/20 lg:scale-105' : ''
                  }`}
                  data-testid={`card-pricing-${index}`}
                >
                  {isPopular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-br from-primary to-secondary text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-2xl mb-2">{service.name}</CardTitle>
                    <CardDescription className="text-sm mb-4">{service.description}</CardDescription>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">₹{service.price.toLocaleString()}</span>
                      {service.duration > 0 && (
                        <span className="text-muted-foreground">/{service.duration}min</span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full" 
                      variant={isPopular ? "default" : "outline"}
                      size="lg"
                      onClick={() => {
                        setSelectedServiceId(service.id);
                        // Scroll to booking form
                        const bookingSection = document.getElementById('booking-form');
                        if (bookingSection) {
                          bookingSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      data-testid={`button-select-plan-${index}`}
                    >
                      Select Plan
                      <CalendarIcon className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Separator className="my-12" />
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="secondary" data-testid="badge-testimonials">
              <Star className="w-4 h-4 mr-2 fill-yellow-400" />
              Success Stories
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Trusted by Hundreds of Happy Clients
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands who have transformed their lives with our expert coaching
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-1">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Extraordinary Results in 90 Days!</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "I never believed I could transform so quickly. The coaches here are truly dedicated and the meal plans are actually delicious! Lost 12kg and gained confidence beyond measure. This is life-changing!"
                </p>
                <p className="font-semibold">Priya Sharma, Delhi</p>
                <p className="text-sm text-muted-foreground">Completed 90 Days Transformation</p>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-2">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Best Investment for My Health</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "The personalized approach makes all the difference. Every suggestion is tailored to my lifestyle. My strength has doubled and I feel energized every single day. Worth every rupee!"
                </p>
                <p className="font-semibold">Rajesh Kumar, Bangalore</p>
                <p className="text-sm text-muted-foreground">3 Months into Coaching</p>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-3">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Professional Guidance That Actually Works</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "After trying countless programs, this one finally delivered real results. The video consultations keep me accountable and motivated. I'm recommending everyone I know!"
                </p>
                <p className="font-semibold">Anjali Mehta, Mumbai</p>
                <p className="text-sm text-muted-foreground">Monthly Coaching Member</p>
              </CardContent>
            </Card>

            {/* Testimonial 4 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-4">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Affordable Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "I was skeptical about affordability affecting quality. Not here! The meal plans are budget-friendly, the workouts are scientifically designed, and the support is incredible. Best decision ever!"
                </p>
                <p className="font-semibold">Vikram Singh, Pune</p>
                <p className="text-sm text-muted-foreground">Completed Initial Consultation</p>
              </CardContent>
            </Card>

            {/* Testimonial 5 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-5">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Life-Changing Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "Started with zero confidence, ended up feeling like a superhero! The live sessions kept me motivated, the nutritionists answered all my silly questions, and now I'm a completely new person!"
                </p>
                <p className="font-semibold">Neha Gupta, Hyderabad</p>
                <p className="text-sm text-muted-foreground">90 Days Transformation Graduate</p>
              </CardContent>
            </Card>

            {/* Testimonial 6 */}
            <Card className="hover-elevate active-elevate-2 transition-all duration-300" data-testid="testimonial-6">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Dream Body, Real Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "Everyone asks what's my secret now! The coaches understand the Indian lifestyle perfectly - they work with what we eat and do. This is the ONLY program that gets it right!"
                </p>
                <p className="font-semibold">Arjun Patel, Ahmedabad</p>
                <p className="text-sm text-muted-foreground">6 Months into Program</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg font-semibold text-primary mb-4">
              ✓ 500+ Transformations | ✓ 98% Success Rate | ✓ Money-Back Guarantee
            </p>
          </div>
          <Separator className="my-12" />
        </div>

        <div className="text-center mb-12">
          <Badge className="mb-4" data-testid="badge-booking">Book Appointment</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Schedule Your Session
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your service, pick a convenient time, and start your transformation journey
          </p>
        </div>

        <div id="booking-form" className="scroll-mt-20"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Service Selection & Calendar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Service Selection */}
            <Card data-testid="card-service-selection">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Step 1: Select Service
                </CardTitle>
                <CardDescription>Choose the service that fits your goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {services?.map((service) => (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 ${
                        selectedServiceId === service.id
                          ? 'border-primary shadow-lg shadow-primary/20 bg-primary/5'
                          : 'border-border/50'
                      }`}
                      onClick={() => setSelectedServiceId(service.id)}
                      data-testid={`service-option-${service.id}`}
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <div className="flex items-baseline gap-1">
                          <IndianRupee className="w-4 h-4" />
                          <span className="text-2xl font-bold">{service.price.toLocaleString()}</span>
                        </div>
                        {service.duration > 0 && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {service.duration} minutes
                          </div>
                        )}
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Date Selection */}
            <Card data-testid="card-date-selection">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  Step 2: Choose Date
                </CardTitle>
                <CardDescription>Select your preferred date</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                  data-testid="calendar-date-picker"
                />
              </CardContent>
            </Card>

            {/* Time Slot Selection */}
            {selectedDate && (
              <Card data-testid="card-time-selection" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    Step 3: Select Time
                  </CardTitle>
                  <CardDescription>
                    Available slots for {format(selectedDate, 'MMMM dd, yyyy')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {slotsLoading ? (
                    <div className="text-center py-8">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Loading available slots...</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                      {timeSlots.map((time) => {
                        const available = isSlotAvailable(time);
                        return (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            disabled={!available}
                            onClick={() => setSelectedTime(time)}
                            className={`transition-all duration-200 ${
                              !available ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                            data-testid={`time-slot-${time}`}
                          >
                            <Clock className="w-3 h-3 mr-1" />
                            {time}
                          </Button>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right: Booking Summary & Form */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <Card className="sticky top-6" data-testid="card-booking-summary">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
                <CardDescription>Review your selection</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedService ? (
                  <>
                    <div>
                      <p className="text-sm font-medium mb-1">Service</p>
                      <p className="text-base">{selectedService.name}</p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm font-medium mb-1">Date</p>
                      <p className="text-base flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                        {selectedDate ? format(selectedDate, 'MMMM dd, yyyy') : 'Not selected'}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm font-medium mb-1">Time</p>
                      <p className="text-base flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        {selectedTime || 'Not selected'}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm font-medium mb-1">Total Amount</p>
                      <p className="text-2xl font-bold flex items-center gap-1">
                        <IndianRupee className="w-5 h-5" />
                        {selectedService.price.toLocaleString()}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Select a service to see booking details
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Contact Form */}
            {selectedServiceId && selectedDate && selectedTime && (
              <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500" data-testid="card-contact-form">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Step 4: Your Details
                  </CardTitle>
                  <CardDescription>Enter your contact information</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...bookingForm}>
                    <form onSubmit={bookingForm.handleSubmit(handleBooking)} className="space-y-4">
                      <FormField
                        control={bookingForm.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input 
                                  placeholder="John Doe" 
                                  {...field} 
                                  className="pl-10"
                                  data-testid="input-customer-name"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={bookingForm.control}
                        name="customerEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input 
                                  type="email" 
                                  placeholder="john@example.com" 
                                  {...field}
                                  className="pl-10"
                                  data-testid="input-customer-email"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={bookingForm.control}
                        name="customerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input 
                                  placeholder="+91 98765 43210" 
                                  {...field}
                                  className="pl-10"
                                  data-testid="input-customer-phone"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={createAppointmentMutation.isPending}
                        data-testid="button-confirm-booking"
                      >
                        {createAppointmentMutation.isPending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Confirming...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Confirm Booking
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
