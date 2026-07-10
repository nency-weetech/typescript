import { Request, Response } from "express";
import { db } from "../config/db.js";
import { Project } from "../models/project.js";
import { ApiResponse, ProjectStatus } from "../interfaces/types.js";
import { ValidateBody } from "../decorators/validation.js";

export class ProjectController {
  @ValidateBody(["title", "description", "peopleCount"])
  createProject(req: Request, res: Response) {
    const { title, description, peopleCount } = req.body;
    const savedItem = db.saveProject(title, description, Number(peopleCount));

    const response: ApiResponse<Project> = {
      success: true,
      data: savedItem,
      meta: { createdAt: new Date(), ipAddress: req.ip || "unkown" },
    };

    res.status(201).json(response);
  }

  fetchProjects(_req: Request, res: Response) {
    const items = db.getAllProjects();

    const response: ApiResponse<Project[]> = {
      success: true,
      data: items,
    };

    res.status(201).json(response);
  }

  @ValidateBody(["status"])
  moveProject(req: Request, res: Response) {
    const { id } = req.params;
    const { status } = req.body;

    const updated = db.updateProjectStatus(id as string, status as ProjectStatus);

    if(!updated) {
        return res.status(400).json({
            success : false,
            error: 'Target Project item not found.'
        });
    }
    res.json({
        success: true,
        message : 'Status updated successfully.'
    })
  }
}
