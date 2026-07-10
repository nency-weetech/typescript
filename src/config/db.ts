import { Project } from "../models/project.js";
import { ProjectStatus } from "../interfaces/types.js";

export class ProjectState {
    private projects : Project[] = [];
    private static instance: ProjectState;

    private constructor() {}

    static getInstance(): ProjectState{
        if(!this.instance){
            this.instance = new ProjectState();
        }
        return this.instance;
    }

    saveProject(title: string, desc: string, people: number): Project {
        const newProject = new Project (
            Math.random().toString(36),
            title,
            desc,
            people
        );
        this.projects.push(newProject);
        return newProject;
    }

    updateProjectStatus(id: string, status: ProjectStatus) : boolean {
        const project = this.projects.find(p => p.id === id);

        if(project) {
            project.status = status;
            return true
        }
        return false
    }

    getAllProjects() : Project[] {
        return [...this.projects];
    }
}

export const db = ProjectState.getInstance();