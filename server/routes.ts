import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { jobApplications } from "@db/schema";
import express from "express";

// Sample project data
const sampleProjects = [
  {
    id: 1,
    title: "Modern Office Complex Electrical Installation",
    category: "Commercial",
    description: "Complete electrical system installation for a 10-story office building, including smart lighting and energy management systems.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    completionDate: "2024-12-20"
  },
  {
    id: 2,
    title: "Manufacturing Plant Power Distribution",
    category: "Industrial",
    description: "Design and installation of high-voltage power distribution system for a large manufacturing facility.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
    completionDate: "2024-11-15"
  },
  {
    id: 3,
    title: "Shopping Mall Lighting Upgrade",
    category: "Retail",
    description: "Energy-efficient lighting upgrade project for a regional shopping center, reducing power consumption by 40%.",
    imageUrl: "https://images.unsplash.com/photo-1567449303078-57ad995bd17f",
    completionDate: "2024-10-01"
  },
  {
    id: 4,
    title: "Hospital Emergency Power System",
    category: "Healthcare",
    description: "Installation of redundant emergency power systems for critical care units in a major hospital.",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514",
    completionDate: "2024-09-30"
  },
  {
    id: 5,
    title: "University Campus Modernization",
    category: "Education",
    description: "Campus-wide electrical infrastructure upgrade including smart building integration for 15 facilities.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585",
    completionDate: "2024-08-15"
  },
  {
    id: 6,
    title: "Solar Power Integration Project",
    category: "Commercial",
    description: "Installation of solar panels and power management systems for a sustainable office complex.",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276",
    completionDate: "2024-07-01"
  }
];

export function registerRoutes(app: Express): Server {
  // Add body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Add debug middleware for all requests
  app.use((req, res, next) => {
    console.log(`\n🔍 ${req.method} ${req.path}`);
    console.log('📡 Request Headers:', JSON.stringify(req.headers, null, 2));
    if (req.body && Object.keys(req.body).length > 0) {
      console.log('📦 Request Body:', JSON.stringify(req.body, null, 2));
    }
    next();
  });

  // Projects endpoint
  app.get("/api/projects", (req, res) => {
    try {
      console.log('\n==== FETCHING PROJECTS ====');
      console.log('📤 Sending projects data');
      res.json(sampleProjects);
      console.log('✅ Projects data sent successfully');
      console.log('==== END PROJECTS FETCH ====\n');
    } catch (error) {
      console.error('💥 Error fetching projects:', error);
      res.status(500).json({
        message: 'Failed to fetch projects',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      console.log('\n==== NEW APPLICATION SUBMISSION ====');
      console.log('📨 Processing new application submission...');
      console.log('📝 Raw request body:', JSON.stringify(req.body, null, 2));

      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'email', 'phone'];
      const missingFields = requiredFields.filter(field => !req.body[field]);

      if (missingFields.length > 0) {
        console.error('❌ Missing required fields:', missingFields);
        return res.status(400).json({
          message: `Missing required fields: ${missingFields.join(', ')}`
        });
      }

      const applicationData = {
        firstName: req.body.firstName.trim(),
        lastName: req.body.lastName.trim(),
        email: req.body.email.trim(),
        phone: req.body.phone.trim(),
        address: req.body.address?.trim() || null,
        city: req.body.city?.trim() || null,
        state: req.body.state?.trim() || null,
        zipCode: req.body.zipCode?.trim() || null,
        highSchool: req.body.highSchool?.trim() || null,
        graduationYear: req.body.graduationYear?.trim() || null,
        isEighteen: req.body.isEighteen || null,
        canWorkInUS: req.body.canWorkInUS || null,
        hasDriverLicense: req.body.hasDriverLicense || null,
        reference1Name: req.body.reference1Name?.trim() || null,
        reference1Phone: req.body.reference1Phone?.trim() || null,
        reference1Relationship: req.body.reference1Relationship?.trim() || null,
        status: 'pending',
      };

      console.log('📦 Prepared application data:', applicationData);

      const newApplication = await db.insert(jobApplications)
        .values(applicationData)
        .returning();

      console.log('✅ Application saved successfully, id:', newApplication[0].id);
      console.log('==== END APPLICATION SUBMISSION ====\n');

      res.status(201).json(newApplication[0]);
    } catch (error) {
      console.error('💥 Error creating application:', error);
      res.status(500).json({
        message: 'Failed to create application. Please ensure all required fields are filled correctly.',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Print all registered routes
  console.log('\n📍 Registered Routes:');
  app._router.stack.forEach((middleware: any) => {
    if (middleware.route) {
      const path = middleware.route.path;
      const methods = Object.keys(middleware.route.methods);
      console.log(`${methods.join(', ').toUpperCase()} ${path}`);
    }
  });
  console.log();

  const httpServer = createServer(app);
  return httpServer;
}