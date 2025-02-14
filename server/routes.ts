import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { jobApplications, projects, employees } from "@db/schema";
import { graphService } from "./services/graphService";
import express from "express";
import { sendContactFormNotification } from "./utils/email";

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

  // Handle job applications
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

      // Save to database first
      const newApplication = await db.insert(jobApplications)
        .values(applicationData)
        .returning();

      // Send email notification about the new application
      const emailSent = await sendContactFormNotification({
        firstName: applicationData.firstName,
        lastName: applicationData.lastName,
        email: applicationData.email,
        phone: applicationData.phone,
        address: applicationData.address || undefined,
        city: applicationData.city || undefined,
        state: applicationData.state || undefined,
        zipCode: applicationData.zipCode || undefined,
        highSchool: applicationData.highSchool || undefined,
        graduationYear: applicationData.graduationYear || undefined,
        isEighteen: applicationData.isEighteen as "yes" | "no" | undefined,
        canWorkInUS: applicationData.canWorkInUS as "yes" | "no" | undefined,
        hasDriverLicense: applicationData.hasDriverLicense as "yes" | "no" | undefined,
        reference1Name: applicationData.reference1Name || undefined,
        reference1Phone: applicationData.reference1Phone || undefined,
        reference1Relationship: applicationData.reference1Relationship || undefined
      });

      console.log('✅ Application saved successfully, id:', newApplication[0].id);
      if (emailSent) {
        console.log('✅ Email notification sent successfully');
      } else {
        console.warn('⚠️ Failed to send email notification');
      }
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

  // Projects endpoint
  app.get("/api/projects", async (req, res) => {
    try {
      console.log('\n==== FETCHING PROJECTS ====');
      const allProjects = await db.select().from(projects).execute();
      console.log('📤 Sending projects data');
      res.json(allProjects);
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

  // Print all registered routes
  // Employee sync endpoint
  app.get("/api/admin/employees", async (req, res) => {
    try {
      const allEmployees = await db.select().from(employees);
      res.json(allEmployees);
    } catch (error) {
      console.error('Error fetching employees:', error);
      res.status(500).json({
        message: 'Failed to fetch employees',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.post("/api/admin/sync-employees", async (req, res) => {
    try {
      const azureUsers = await graphService.getUsers();
      
      for (const user of azureUsers) {
        await db
          .insert(employees)
          .values({
            azureId: user.id,
            displayName: user.displayName,
            email: user.mail,
            department: user.department,
            jobTitle: user.jobTitle
          })
          .onConflictDoUpdate({
            target: employees.azureId,
            set: {
              displayName: user.displayName,
              email: user.mail,
              department: user.department,
              jobTitle: user.jobTitle,
              updatedAt: new Date()
            }
          });
      }
      
      res.json({ message: "Employees synced successfully" });
    } catch (error) {
      console.error('Error syncing employees:', error);
      res.status(500).json({
        message: 'Failed to sync employees',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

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