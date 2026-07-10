import { IProject, ProjectStatus } from "../interfaces/types.js";

export class Project implements IProject {
    constructor (
        public id: string,
        public title: string,
        public description : string,
        public peopleCount: number,
        public status: ProjectStatus = ProjectStatus.Active,
    ) {}
}