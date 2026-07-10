import { IProject, ProjectStatus } from "../interfaces/types.js";
export declare class Project implements IProject {
    id: string;
    title: string;
    description: string;
    peopleCount: number;
    status: ProjectStatus;
    constructor(id: string, title: string, description: string, peopleCount: number, status?: ProjectStatus);
}
//# sourceMappingURL=project.d.ts.map