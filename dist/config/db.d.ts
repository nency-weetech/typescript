import { Project } from "../models/project.js";
import { ProjectStatus } from "../interfaces/types.js";
export declare class ProjectState {
    private projects;
    private static instance;
    private constructor();
    static getInstance(): ProjectState;
    saveProject(title: string, desc: string, people: number): Project;
    updateProjectStatus(id: string, status: ProjectStatus): boolean;
    getAllProjects(): Project[];
}
export declare const db: ProjectState;
//# sourceMappingURL=db.d.ts.map