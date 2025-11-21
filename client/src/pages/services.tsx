import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Dumbbell, UtensilsCrossed, Target, Video, Users, ArrowRight, Sparkles } from "lucide-react";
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

export default function Services() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4" variant="secondary" data-testid="badge-our-services">
            <Sparkles className="w-4 h-4 mr-2" />
            Our Services
          </Badge>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Everything You Need to Succeed
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive fitness solutions tailored to your goals, budget, and lifestyle
          </p>
          <Link href="/booking">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-primary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 group"
              data-testid="button-start-booking"
            >
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl border-border/50"
                data-testid={`card-service-feature-${index}`}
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
                <CardContent className="pt-0">
                  <Link href="/booking">
                    <Button 
                      className="w-full" 
                      variant="default"
                      size="lg"
                      data-testid={`button-service-feature-${index}`}
                    >
                      Book Now
                      <Calendar className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 mt-16 bg-gradient-to-br from-primary via-secondary to-accent text-white rounded-xl max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Choose Your Perfect Plan
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Select any of our comprehensive services and book your first session today.
            Our expert coaches are ready to transform your fitness journey!
          </p>
          <Link href="/booking">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-cta-services"
            >
              Book Your Session Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
