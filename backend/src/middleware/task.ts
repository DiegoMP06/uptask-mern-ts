import { RequestHandler } from 'express';
import Task from '../models/Task';

export const taskExists: RequestHandler = async (request, response, next) => {
    const { taskId } = request.params;
    try {
        const task = await Task.findById(taskId);

        if (!task) {
            const error = new Error('Tarea no encontrada');
            response.status(404).json({ message: error.message });
            return;
        }

        request.task = task;
        next();
    } catch {
        response.status(500).json({ message: 'Hubo un error' });
    }
};

export const taskBelongsToProject: RequestHandler = async (
    request,
    response,
    next,
) => {
    const { task, project } = request;
    if (task.project?.toString() !== project._id.toString()) {
        const error = new Error('Acción no Permitida');
        response.status(400).json({ message: error.message });
        return;
    }
    next();
};
