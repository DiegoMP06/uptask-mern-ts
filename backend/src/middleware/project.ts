import { RequestHandler } from 'express';
import Project from '../models/Project';

export const projectExists: RequestHandler = async (
    request,
    response,
    next,
) => {
    const { projectId } = request.params;
    try {
        const project = await Project.findById(projectId);

        if (!project) {
            const error = new Error('Proyecto no encontrado');
            response.status(404).json({ message: error.message });
            return;
        }

        request.project = project;

        next();
    } catch {
        response.status(500).json({ message: 'Hubo un error' });
    }
};

export const hasAuthorization: RequestHandler = async (
    request,
    response,
    next,
) => {
    const { project, user } = request;
    if (
        project.manager?.toString() !== user?._id.toString() &&
        !project.team_members.some(
            (member) => member?.toString() === user?._id.toString(),
        )
    ) {
        const error = new Error('Acción no Permitida');
        response.status(401).json({ message: error.message });
        return;
    }
    next();
};

export const isManagerProject: RequestHandler = async (
    request,
    response,
    next,
) => {
    const { project, user } = request;
    if (project.manager?.toString() !== user?._id.toString()) {
        const error = new Error('Acción no Permitida');
        response.status(401).json({ message: error.message });
        return;
    }
    next();
};
