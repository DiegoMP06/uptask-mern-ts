import mongoose, { Schema, Document, PopulatedDoc, Types } from 'mongoose';
import { IUser } from './User';
import { ITask } from './Task';

export interface INote extends Document {
    content: string;
    createdBy: PopulatedDoc<IUser & Document>;
    task: PopulatedDoc<ITask & Document>;
}

export const NoteSchema: Schema = new Schema(
    {
        content: {
            type: String,
            required: true,
            trim: true,
        },
        createdBy: {
            type: Types.ObjectId,
            ref: 'User',
            required: true,
        },
        task: {
            type: Types.ObjectId,
            ref: 'Task',
            required: true,
        },
    },
    { timestamps: true },
);

const Note = mongoose.model<INote>('Note', NoteSchema);

export default Note;
