import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { type Appointment, type Service } from "@shared/schema";
import { Calendar, Clock, IndianRupee, CheckCircle2, History } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: appointments, isLoading: appointmentsLoading } = useQuery<Appointment[]>({
    queryKey: ['/api/appointments'],
    queryFn: async () => {
      const response = await fetch('/api/appointments');
      if (!response.ok) throw new Error('Failed to fetch appointments');
      return response.json();
    },
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ['/api/services'],
    queryFn: async () => {
      const response = await fetch('/api/services');
      if (!response.ok) throw new Error('Failed to fetch services');
      return response.json();
    },
  });

  const getServiceById = (serviceId: string) => {
    return services?.find(s => s.id === serviceId);
  };

  const upcomingAppointments = appointments?.filter(apt => {
    const aptDate = new Date(apt.appointmentDate);
    return aptDate >= new Date();
  }).sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime());

  const pastAppointments = appointments?.filter(apt => {
    const aptDate = new Date(apt.appointmentDate);
    return aptDate < new Date();
  }).sort((a, b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime());

  if (appointmentsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Badge className="mb-4" data-testid="badge-dashboard">Dashboard</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Your Appointments
          </h1>
          <p className="text-xl text-muted-foreground">
            Track your fitness journey and manage your bookings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <CardDescription>Total Bookings</CardDescription>
              <CardTitle className="text-4xl">{appointments?.length || 0}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                All time
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <CardHeader className="pb-3">
              <CardDescription>Upcoming Sessions</CardDescription>
              <CardTitle className="text-4xl">{upcomingAppointments?.length || 0}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4" />
                Confirmed
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <CardHeader className="pb-3">
              <CardDescription>Completed</CardDescription>
              <CardTitle className="text-4xl">{pastAppointments?.length || 0}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <History className="w-4 h-4" />
                Past sessions
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-secondary" />
            Upcoming Appointments
          </h2>
          {upcomingAppointments && upcomingAppointments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingAppointments.map((appointment) => {
                const service = getServiceById(appointment.serviceId);
                return (
                  <Card 
                    key={appointment.id} 
                    className="hover-elevate transition-all duration-300 border-l-4 border-l-secondary"
                    data-testid={`card-upcoming-appointment-${appointment.id}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary" className="animate-pulse">
                          Upcoming
                        </Badge>
                        <Badge variant="outline">
                          {appointment.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{service?.name}</CardTitle>
                      <CardDescription>{appointment.customerName}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{format(new Date(appointment.appointmentDate), 'MMMM dd, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{appointment.appointmentTime}</span>
                      </div>
                      {service && (
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <IndianRupee className="w-4 h-4" />
                          <span>{service.price.toLocaleString()}</span>
                        </div>
                      )}
                      <Separator />
                      <div className="text-xs text-muted-foreground">
                        <p>Contact: {appointment.customerPhone}</p>
                        <p>Email: {appointment.customerEmail}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <CardTitle className="mb-2">No Upcoming Appointments</CardTitle>
              <CardDescription>
                You don't have any upcoming sessions scheduled.
                <br />
                Book your first appointment to start your fitness journey!
              </CardDescription>
            </Card>
          )}
        </div>

        {/* Past Appointments */}
        {pastAppointments && pastAppointments.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <History className="w-6 h-6 text-muted-foreground" />
              Past Appointments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastAppointments.map((appointment) => {
                const service = getServiceById(appointment.serviceId);
                return (
                  <Card 
                    key={appointment.id} 
                    className="opacity-75 hover:opacity-100 transition-opacity duration-300"
                    data-testid={`card-past-appointment-${appointment.id}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline">
                          Completed
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{service?.name}</CardTitle>
                      <CardDescription>{appointment.customerName}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{format(new Date(appointment.appointmentDate), 'MMMM dd, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{appointment.appointmentTime}</span>
                      </div>
                      {service && (
                        <div className="flex items-center gap-2 text-sm">
                          <IndianRupee className="w-4 h-4 text-muted-foreground" />
                          <span>{service.price.toLocaleString()}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
