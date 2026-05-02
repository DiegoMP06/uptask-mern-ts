import { RequestHandler } from 'express';
import Note from '../models/Note';

export const noteExists: RequestHandler = async (request, response, next) => {
    const { noteId } = request.params;
    try {
        const note = await Note.findById(noteId);

        if (!note) {
            const error = new Error('Tarea no encontrada');
            response.status(404).json({ message: error.message });
            return;
        }

        request.note = note;
        next();
    } catch {
        response.status(500).json({ message: 'Hubo un error' });
    }
};

export const noteBelongsToTask: RequestHandler = async (
    request,
    response,
    next,
) => {
    const { task, note } = request;
    if (note.task?.toString() !== task._id.toString()) {
        const error = new Error('Acción no Permitida');
        response.status(400).json({ message: error.message });
        return;
    }

    next();
};
