import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Dumbbell, UtensilsCrossed, Target, Video, Users, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { type Service } from "@shared/schema";
import heroImage from "@assets/generated_images/hero_fitness_action_shot.png";
import workoutImage from "@assets/generated_images/best_workout_split_training.png";
import dietPlanImage from "@assets/generated_images/affordable_diet_meal_prep.png";
import tastyMealImage from "@assets/generated_images/tasty_effective_diet_meal.png";
import goalImage from "@assets/generated_images/90-day_goal_achievement.png";
import liveSessionImage from "@assets/generated_images/live_training_session.png";
import videoCallImage from "@assets/generated_images/video_call_consultation.png";

const features = [
  {
    icon: Dumbbell,
    title: "Best Workout Split",
    description: "Customized training programs designed by expert coaches to maximize your muscle growth and strength gains efficiently.",
    image: workoutImage,
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: UtensilsCrossed,
    title: "Cheapest Diet Plans",
    description: "Affordable, science-backed nutrition plans that fit your budget without compromising on quality or results.",
    image: dietPlanImage,
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Sparkles,
    title: "Effective Diet & Tasty",
    description: "Delicious meals that you'll actually enjoy eating while achieving your fitness goals faster than ever.",
    image: tastyMealImage,
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Target,
    title: "Achieve Goal in 90 Days",
    description: "Proven transformation system with measurable milestones to reach your dream physique in just 3 months.",
    image: goalImage,
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Users,
    title: "Live to Live Session",
    description: "Real-time personal training sessions with direct feedback and form corrections for optimal performance.",
    image: liveSessionImage,
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: Video,
    title: "Video Call for Better Understanding",
    description: "One-on-one video consultations to discuss your goals, challenges, and create a personalized roadmap to success.",
    image: videoCallImage,
    color: "from-cyan-500 to-blue-500"
  },
];

export default function Home() {
  const { data: services, isLoading: servicesLoading, error: servicesError } = useQuery<Service[]>({
    queryKey: ['/api/services'],
    queryFn: async () => {
      const response = await fetch('/api/services');
      if (!response.ok) throw new Error('Failed to fetch services');
      return response.json();
    },
  });
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge 
            className="mb-6 px-4 py-2 text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 bg-white/10 backdrop-blur-md border-white/20 text-white hover-elevate"
            data-testid="badge-transformations"
          >
            <Sparkles className="w-4 h-4 mr-2 inline" />
            500+ Successful Transformations
          </Badge>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
            Transform Your Body in
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
              90 Days
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            Expert fitness coaching, personalized nutrition plans, and live sessions
            to help you achieve your dream physique
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-7 duration-700 delay-300">
            <Link href="/booking">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 group"
                data-testid="button-book-session"
              >
                Book Your Session
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/services">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
                data-testid="button-view-services"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary" data-testid="badge-features">
              Why Choose Us
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive fitness solutions tailored to your goals, budget, and lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl border-border/50"
                data-testid={`card-feature-${index}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color}`}>
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary" data-testid="badge-pricing">
              Pricing Plans
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Choose Your Path to Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Flexible options to match your commitment level and budget
            </p>
          </div>

          {servicesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[1, 2, 3].map((i) => (
                <Card key={i} data-testid={`skeleton-service-${i}`}>
                  <CardHeader>
                    <Skeleton className="h-8 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-4" />
                    <Skeleton className="h-12 w-full" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {[1, 2, 3, 4].map((j) => (
                        <Skeleton key={j} className="h-4 w-full" />
                      ))}
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : servicesError ? (
            <Card className="p-12 text-center max-w-2xl mx-auto border-destructive/50" data-testid="error-services">
              <CardTitle className="mb-2 text-destructive">Failed to Load Services</CardTitle>
              <CardDescription>
                We couldn't load the pricing plans. Please refresh the page or try again later.
              </CardDescription>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {services?.map((service, index) => {
                const isPopular = service.name === "Monthly Coaching";
                return (
                  <Card 
                    key={service.id}
                    className={`relative overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 ${
                      isPopular ? 'border-primary shadow-lg shadow-primary/20 scale-105' : ''
                    }`}
                    data-testid={`card-service-${index}`}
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
                      <Link href="/booking">
                        <Button 
                          className="w-full" 
                          variant={isPopular ? "default" : "outline"}
                          size="lg"
                          data-testid={`button-select-service-${index}`}
                        >
                          Select Plan
                          <Calendar className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join hundreds of successful clients who achieved their dream physique.
            Book your consultation today and start your journey!
          </p>
          <Link href="/booking">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-cta-booking"
            >
              Book Your Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
