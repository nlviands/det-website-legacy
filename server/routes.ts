import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { projects, jobs, inquiries, jobApplications } from "@db/schema";
import { desc, eq } from "drizzle-orm";
import { sendContactFormNotification } from "./utils/email";
import express from "express";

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

app.post("/api/inquiries", async (req, res) => {
    try {
      console.log('\n==== NEW INQUIRY SUBMISSION ====');
      console.log('📨 Processing new inquiry submission...');
      console.log('📝 Raw request body:', JSON.stringify(req.body, null, 2));

      // Sanitize and prepare the data
      const emailData = {
        name: req.body.name?.trim(),
        email: req.body.email?.trim(),
        company: req.body.company?.trim() || null,
        message: req.body.message?.trim(),
        service: req.body.service?.trim()
      };

      // Validate required fields
      if (!emailData.name || !emailData.email || !emailData.message || !emailData.service) {
        console.error('❌ Missing required fields:', {
          hasName: !!emailData.name,
          hasEmail: !!emailData.email,
          hasMessage: !!emailData.message,
          hasService: !!emailData.service
        });
        return res.status(400).json({
          message: 'Please ensure all required fields are filled correctly.'
        });
      }

      console.log('📧 Prepared email data:', JSON.stringify(emailData, null, 2));

      // Save to database first
      console.log('💾 Saving to database...');
      const newInquiry = await db.insert(inquiries).values({
        name: emailData.name,
        email: emailData.email,
        company: emailData.company,
        message: emailData.message,
        service: emailData.service
      }).returning();

      console.log('✅ Inquiry saved to database successfully, id:', newInquiry[0].id);

      // Send email notification
      console.log('📤 Preparing to send email notification with data:', {
        name: emailData.name,
        email: emailData.email,
        company: emailData.company || "Not provided",
        message: `Length: ${emailData.message.length} chars`,
        service: emailData.service
      });

      const emailSent = await sendContactFormNotification({
        name: emailData.name,
        email: emailData.email,
        company: emailData.company || "Not provided",
        message: emailData.message,
        service: emailData.service
      });

      console.log('📫 Email sending attempt completed, success:', emailSent);

      if (!emailSent) {
        console.error('⚠️ Email notification failed but inquiry was saved');
        return res.status(207).json({
          inquiry: newInquiry[0],
          warning: "Your inquiry was saved but we couldn't send the email notification."
        });
      }

      console.log('🎉 Email notification sent successfully for inquiry:', newInquiry[0].id);
      console.log('==== END INQUIRY SUBMISSION ====\n');
      res.json(newInquiry[0]);
    } catch (error: any) {
      console.error('💥 Error processing inquiry:', error);
      res.status(500).json({ 
        message: 'Failed to submit inquiry. Please try again.',
        error: error.message 
      });
    }
  });

  // Keep other existing routes
  app.get("/api/projects", async (_req, res) => {
    const allProjects = await db.query.projects.findMany({
      orderBy: desc(projects.completionDate)
    });
    res.json(allProjects);
  });

  app.get("/api/jobs", async (_req, res) => {
    const allJobs = await db.query.jobs.findMany({
      orderBy: desc(jobs.postedDate)
    });
    res.json(allJobs);
  });

  if (process.env.NODE_ENV !== 'production') {
    app.post("/api/test-email", async (req, res) => {
      try {
        const testData = {
          name: "DET Test Email",
          email: "info@detech.org",
          company: "DET Test Company",
          message: "This is a test message sent at " + new Date().toISOString(),
          service: "Email System Test"
        };

        console.log('Attempting to send test email...');
        const emailSent = await sendContactFormNotification(testData);

        if (emailSent) {
          console.log('Test email sent successfully');
          res.json({ 
            success: true, 
            message: "Test email sent successfully",
            details: "Email should arrive at info@detech.org. Please check both inbox and spam folder."
          });
        } else {
          console.error('Failed to send test email');
          res.status(500).json({ 
            success: false, 
            message: "Failed to send test email", 
            details: "The email service rejected the attempt to send the test email."
          });
        }
      } catch (error) {
        console.error('Test email error:', error);
        res.status(500).json({ 
          success: false, 
          message: "Error sending test email", 
          error: error.message,
          details: "An unexpected error occurred while trying to send the test email."
        });
      }
    });
  }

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

  app.get("/api/projects/:id", async (req, res) => {
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, parseInt(req.params.id))
    });
    if (!project) {
      res.status(404).send("Project not found");
      return;
    }
    res.json(project);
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