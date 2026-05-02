import { RequestHandler } from 'express';
import Project from '../models/Project';
export class ProjectController {
    static getAllProjects: RequestHandler = async (request, response) => {
        try {
            const projects = await Project.find({
                $or: [
                    { manager: request.user?._id },
                    { team_members: request.user?._id },
                ],
            });

            response.json(projects);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static createProject: RequestHandler = async (request, response) => {
        const project = new Project(request.body);

        project.manager = request.user?._id;

        try {
            // await Project.create(request.body);
            await project.save();
            response.json({ message: 'Proyecto creado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static getProjectById: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            await project.populate('tasks');

            response.json(project);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static updateProject: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            project.project_name = request.body.project_name;
            project.client_name = request.body.client_name;
            project.description = request.body.description;

            await project.save();
            response.json({ message: 'Proyecto actualizado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static deleteProject: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            await project.deleteOne();
            response.json({ message: 'Proyecto eliminado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };
}
