import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import { projects, jobs, inquiries } from "@db/schema";
import { desc, eq } from "drizzle-orm";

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
    const newInquiry = await db.insert(inquiries).values({
      name: req.body.name,
      email: req.body.email,
      company: req.body.company,
      message: req.body.message,
      service: req.body.service
    }).returning();
    res.json(newInquiry[0]);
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
