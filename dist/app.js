import express from 'express';
import { ProjectController } from './controllers/project.controller.js';
const app = express();
app.use(express.json());
const controller = new ProjectController();
app.post('/api/projects', controller.createProject.bind(controller));
app.get('/api', controller.fetchProjects.bind(controller));
app.patch('/api/project/:id', controller.moveProject.bind(controller));
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`server running on ${PORT}`);
});
//# sourceMappingURL=app.js.map