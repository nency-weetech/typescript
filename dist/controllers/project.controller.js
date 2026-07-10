var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { db } from "../config/db.js";
import { ValidateBody } from "../decorators/validation.js";
export class ProjectController {
    createProject(req, res) {
        const { title, description, peopleCount } = req.body;
        const savedItem = db.saveProject(title, description, Number(peopleCount));
        const response = {
            success: true,
            data: savedItem,
            meta: { createdAt: new Date(), ipAddress: req.ip || "unkown" },
        };
        res.status(201).json(response);
    }
    fetchProjects(_req, res) {
        const items = db.getAllProjects();
        const response = {
            success: true,
            data: items,
        };
        res.status(201).json(response);
    }
    moveProject(req, res) {
        const { id } = req.params;
        const { status } = req.body;
        const updated = db.updateProjectStatus(id, status);
        if (!updated) {
            return res.status(400).json({
                success: false,
                error: 'Target Project item not found.'
            });
        }
        res.json({
            success: true,
            message: 'Status updated successfully.'
        });
    }
}
__decorate([
    ValidateBody(["title", "description", "peopleCount"])
], ProjectController.prototype, "createProject", null);
__decorate([
    ValidateBody(["status"])
], ProjectController.prototype, "moveProject", null);
//# sourceMappingURL=project.controller.js.map