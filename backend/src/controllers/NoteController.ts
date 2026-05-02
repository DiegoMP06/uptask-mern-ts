import { RequestHandler } from 'express';
import Note, { INote } from '../models/Note';

export class NoteController {
    static createNote: RequestHandler<unknown, unknown, INote> = async (
        request,
        response,
    ) => {
        const { content } = request.body;
        const { user, task } = request;

        try {
            const note = new Note();
            note.content = content;
            note.createdBy = user?._id;
            note.task = task._id;
            task.notes.push(note._id);
            await Promise.allSettled([note.save(), task.save()]);
            response.json({ message: 'Nota creada correctamente' });
        } catch {
            response.json({ message: 'Hubo un error' });
        }
    };

    static getTaskNotes: RequestHandler = async (request, response) => {
        try {
            const notes = await Note.find({ task: request.task._id }).populate({
                path: 'createdBy',
                select: '_id name',
            });
            response.json(notes);
        } catch {
            response.json({ message: 'Hubo un error' });
        }
    };

    static deleteNote: RequestHandler = async (request, response) => {
        const { note, user, task } = request;

        if (note.createdBy?.toString() !== user?._id.toString()) {
            const error = new Error('Acción no permitida');
            response.status(401).json({ message: error.message });
            return;
        }

        try {
            task.notes = task.notes.filter(
                (id) => id?.toString() !== note._id.toString(),
            );

            await Promise.allSettled([task.save(), note.deleteOne()]);

            response.json({ message: 'Nota eliminada correctamente' });
        } catch {
            response.json({ message: 'Hubo un error' });
        }
    };
}
