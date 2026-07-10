import { Project } from "../models/project.js";
export class ProjectState {
    projects = [];
    static instance;
    constructor() { }
    static getInstance() {
        if (!this.instance) {
            this.instance = new ProjectState();
        }
        return this.instance;
    }
    saveProject(title, desc, people) {
        const newProject = new Project(Math.random().toString(36), title, desc, people);
        this.projects.push(newProject);
        return newProject;
    }
    updateProjectStatus(id, status) {
        const project = this.projects.find(p => p.id === id);
        if (project) {
            project.status = status;
            return true;
        }
        return false;
    }
    getAllProjects() {
        return [...this.projects];
    }
}
export const db = ProjectState.getInstance();
//# sourceMappingURL=db.js.map