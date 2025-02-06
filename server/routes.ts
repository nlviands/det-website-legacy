import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { jobApplications, projects } from "@db/schema";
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

  // Contact form inquiries endpoint
  app.post("/api/inquiries", async (req, res) => {
    try {
      console.log('\n==== NEW INQUIRY SUBMISSION ====');
      console.log('📨 Processing new inquiry...');
      console.log('📝 Raw request body:', JSON.stringify(req.body, null, 2));

      // Send email notification
      const emailSent = await sendContactFormNotification(req.body);

      if (emailSent) {
        console.log('✅ Email notification sent successfully');
        res.status(200).json({
          message: 'Your inquiry has been submitted successfully.'
        });
      } else {
        console.error('❌ Failed to send email notification');
        res.status(500).json({
          message: 'Your inquiry was received but we encountered an issue sending the notification.'
        });
      }

      console.log('==== END INQUIRY SUBMISSION ====\n');
    } catch (error) {
      console.error('💥 Error processing inquiry:', error);
      res.status(500).json({
        message: 'Failed to process inquiry',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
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
        name: `${applicationData.firstName} ${applicationData.lastName}`,
        email: applicationData.email,
        company: '', // Empty string for company field
        service: 'Job Application',
        message: `
New job application received from ${applicationData.firstName} ${applicationData.lastName}

Contact Information:
- Email: ${applicationData.email}
- Phone: ${applicationData.phone}
- Location: ${[applicationData.city, applicationData.state].filter(Boolean).join(', ')}

Education:
- High School: ${applicationData.highSchool || 'Not specified'}
- Graduation Year: ${applicationData.graduationYear || 'Not specified'}

Additional Information:
- Is 18 or older: ${applicationData.isEighteen ? 'Yes' : 'No'}
- Can work in US: ${applicationData.canWorkInUS ? 'Yes' : 'No'}
- Has Driver's License: ${applicationData.hasDriverLicense ? 'Yes' : 'No'}

Reference:
- Name: ${applicationData.reference1Name || 'Not provided'}
- Phone: ${applicationData.reference1Phone || 'Not provided'}
- Relationship: ${applicationData.reference1Relationship || 'Not specified'}
`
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