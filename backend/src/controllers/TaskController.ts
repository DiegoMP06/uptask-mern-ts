import { RequestHandler } from 'express';
import Task from '../models/Task';

export class TaskController {
    static createTask: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            const task = new Task(request.body);
            task.project = project._id;
            project.tasks.push(task._id);

            await Promise.allSettled([task.save(), project.save()]);

            response.json({ message: 'Tarea creada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static getProjectTasks: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            const tasks = await Task.find({
                project: project._id,
            }).populate('project');

            response.json(tasks);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static getTaskById: RequestHandler = async (request, response) => {
        const { task } = request;

        try {
            await Promise.allSettled([
                task.populate({
                    path: 'completedBy.user',
                    select: '_id name',
                }),
                task.populate({
                    path: 'notes',
                    populate: {
                        path: 'createdBy',
                        select: '_id name',
                    },
                }),
            ]);

            response.json(task);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static updateTask: RequestHandler = async (request, response) => {
        const { task } = request;

        try {
            task.name = request.body.name;
            task.description = request.body.description;

            await task.save();

            response.json({ message: 'Tarea actualizada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static deleteTask: RequestHandler = async (request, response) => {
        const { project, task } = request;
        try {
            project.tasks = project.tasks.filter(
                (task) => task?.toString() !== task?._id.toString(),
            );

            await Promise.allSettled([task.deleteOne(), project.save()]);

            response.json({ message: 'Tarea eliminada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static updateTaskStatus: RequestHandler = async (request, response) => {
        const { status } = request.body;
        const { task, user } = request;
        try {
            task.status = status;

            const data = {
                user: user?._id,
                status,
            };
            task.completedBy?.push(data);

            await task.save();
            response.json({ message: 'Tarea actualizada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };
}
