import { Request, Response } from "express";
export declare class ProjectController {
    createProject(req: Request, res: Response): void;
    fetchProjects(_req: Request, res: Response): void;
    moveProject(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
}
//# sourceMappingURL=project.controller.d.ts.map