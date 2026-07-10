import { ProjectStatus } from "../interfaces/types.js";
export class Project {
    id;
    title;
    description;
    peopleCount;
    status;
    constructor(id, title, description, peopleCount, status = ProjectStatus.Active) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.peopleCount = peopleCount;
        this.status = status;
    }
}
//# sourceMappingURL=project.js.map