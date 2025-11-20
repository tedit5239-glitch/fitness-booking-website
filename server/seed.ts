import { db } from "./db";
import { services } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Check if services already exist
    const existingServices = await db.select().from(services);
    
    if (existingServices.length > 0) {
      console.log("✅ Services already exist, skipping seed");
      return;
    }

    // Insert initial services
    await db.insert(services).values([
      {
        name: "Initial Consultation",
        description: "Perfect for beginners looking to start their fitness journey",
        price: 1999,
        duration: 60,
        features: ["Full body assessment", "Goal setting session", "Personalized plan overview", "Nutrition basics"]
      },
      {
        name: "Monthly Coaching",
        description: "Comprehensive monthly fitness and nutrition coaching program",
        price: 5999,
        duration: 0,
        features: ["4 weekly video calls", "Custom workout plan", "Meal plan & recipes", "24/7 chat support", "Progress tracking"]
      },
      {
        name: "90-Day Transformation",
        description: "Complete body transformation program with guaranteed results",
        price: 14999,
        duration: 0,
        features: ["12 weekly sessions", "Advanced training split", "Detailed meal planning", "Supplement guidance", "Before/after analysis", "Lifetime support group"]
      }
    ]);

    console.log("✅ Database seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
