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
      const newInquiry = await db.insert(inquiries).values({
        name: req.body.name,
        email: req.body.email,
        company: req.body.company,
        message: req.body.message,
        service: req.body.service
      }).returning();

      console.log('Inquiry saved to database successfully');

      // Send email notification
      const emailSent = await sendContactFormNotification({
        name: req.body.name,
        email: req.body.email,
        company: req.body.company,
        message: req.body.message,
        service: req.body.service
      });

      if (!emailSent) {
        console.error('Email notification failed but inquiry was saved');
      }

      res.json(newInquiry[0]);
    } catch (error) {
      console.error('Error processing inquiry:', error);
      res.status(500).json({ 
        message: 'Failed to submit inquiry. Please try again.' 
      });
    }
  });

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