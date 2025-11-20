import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAppointmentSchema, insertServiceSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all services
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching services: " + error.message });
    }
  });

  // Create a new service (for initial setup/admin)
  app.post("/api/services", async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error: any) {
      res.status(400).json({ message: "Error creating service: " + error.message });
    }
  });

  // Get all appointments
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAllAppointments();
      res.json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching appointments: " + error.message });
    }
  });

  // Get appointments by date (for checking slot availability)
  app.get("/api/appointments/date/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const appointments = await storage.getAppointmentsByDate(date);
      res.json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching appointments: " + error.message });
    }
  });

  // Get available time slots for a specific date and service
  app.get("/api/available-slots/:date/:serviceId", async (req, res) => {
    try {
      const { date, serviceId } = req.params;
      
      // All possible time slots
      const allSlots = [
        "09:00", "10:00", "11:00", "12:00",
        "14:00", "15:00", "16:00", "17:00", "18:00"
      ];

      // Get booked appointments for this date and service
      const appointments = await storage.getAppointmentsByDate(date);
      const bookedSlots = appointments
        .filter(apt => apt.serviceId === serviceId)
        .map(apt => apt.appointmentTime);

      // Return available slots
      const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));
      res.json({ availableSlots, bookedSlots });
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching available slots: " + error.message });
    }
  });

  // Create a new appointment
  app.post("/api/appointments", async (req, res) => {
    try {
      const validatedData = insertAppointmentSchema.parse(req.body);
      
      // Attempt to create appointment - let database unique constraint handle conflicts
      const appointment = await storage.createAppointment(validatedData);
      res.status(201).json(appointment);
    } catch (error: any) {
      // Handle unique constraint violation
      if (error.code === '23505' || error.message?.includes('unique')) {
        return res.status(409).json({ 
          message: "This time slot is already booked for this service. Please select another time." 
        });
      }
      
      // Handle validation errors
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid appointment data: " + error.message });
      }
      
      // Handle other errors
      res.status(500).json({ message: "Error creating appointment: " + error.message });
    }
  });

  // Get specific appointment
  app.get("/api/appointments/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const appointment = await storage.getAppointmentById(id);
      
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      
      res.json(appointment);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching appointment: " + error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
