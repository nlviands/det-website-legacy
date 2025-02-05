import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { projects, jobs, inquiries, jobApplications } from "@db/schema";
import { desc, eq } from "drizzle-orm";
import { sendContactFormNotification } from "./utils/email";

export function registerRoutes(app: Express): Server {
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

  app.post("/api/inquiries", async (req, res) => {
    try {
      console.log('Processing new inquiry submission...');
      console.log('Request body:', {
        name: req.body.name,
        email: req.body.email,
        service: req.body.service,
        hasCompany: !!req.body.company,
        messageLength: req.body.message?.length,
        timestamp: new Date().toISOString()
      });

      const newInquiry = await db.insert(inquiries).values({
        name: req.body.name,
        email: req.body.email,
        company: req.body.company,
        message: req.body.message,
        service: req.body.service
      }).returning();

      console.log('Inquiry saved to database successfully, id:', newInquiry[0].id);

      // Send email notification
      console.log('Attempting to send email notification for inquiry:', newInquiry[0].id);
      const emailSent = await sendContactFormNotification({
        name: req.body.name,
        email: req.body.email,
        company: req.body.company,
        message: req.body.message,
        service: req.body.service
      });

      if (!emailSent) {
        console.error('Email notification failed but inquiry was saved');
        // Return success but include warning about email
        return res.status(207).json({
          inquiry: newInquiry[0],
          warning: "Your inquiry was saved but we couldn't send the email notification."
        });
      }

      console.log('Email notification sent successfully for inquiry:', newInquiry[0].id);
      res.json(newInquiry[0]);
    } catch (error) {
      console.error('Error processing inquiry:', error);
      res.status(500).json({ 
        message: 'Failed to submit inquiry. Please try again.' 
      });
    }
  });

  // Test endpoint for email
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

        console.log('Attempting to send test email with data:', {
          to: 'info@detech.org',
          from: 'info@detech.org',
          subject: 'DET Website - Test Email ' + new Date().toLocaleTimeString(),
        });

        const emailSent = await sendContactFormNotification(testData);
        if (emailSent) {
          console.log('SendGrid accepted the test email for delivery');
          res.json({ 
            success: true, 
            message: "Test email sent successfully",
            details: "Email should arrive at info@detech.org. Please check both inbox and spam folder."
          });
        } else {
          console.error('SendGrid failed to accept the test email');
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
      // Validate the incoming data matches our schema
      const applicationData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address || null,
        city: req.body.city || null,
        state: req.body.state || null,
        zipCode: req.body.zipCode || null,
        highSchool: req.body.highSchool || null,
        graduationYear: req.body.graduationYear || null,
        isEighteen: req.body.isEighteen || null,
        canWorkInUS: req.body.canWorkInUS || null,
        hasDriverLicense: req.body.hasDriverLicense || null,
        reference1Name: req.body.reference1Name || null,
        reference1Phone: req.body.reference1Phone || null,
        reference1Relationship: req.body.reference1Relationship || null,
        status: 'pending',
      };

      const newApplication = await db.insert(jobApplications)
        .values(applicationData)
        .returning();

      res.status(201).json(newApplication[0]);
    } catch (error) {
      console.error('Error creating application:', error);
      res.status(500).json({ 
        message: 'Failed to create application. Please ensure all required fields are filled correctly.' 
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

  const httpServer = createServer(app);
  return httpServer;
}