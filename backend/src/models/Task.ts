import mongoose, { Schema, Document, Types, PopulatedDoc } from 'mongoose';
import { IUser } from './User';
import { IProject } from './Project';
import Note, { INote } from './Note';

export const taskStatus = {
    PENDING: 'pending',
    ON_HOLD: 'on_hold',
    IN_PROGRESS: 'in_progress',
    UNDER_REVIEW: 'under_review',
    COMPLETED: 'completed',
} as const;

export type TaskStatus = (typeof taskStatus)[keyof typeof taskStatus];

export interface ITask extends Document {
    name: string;
    description: string;
    status: TaskStatus;
    project: PopulatedDoc<IProject & Document>;
    completedBy:
        | {
              user: PopulatedDoc<IUser & Document>;
              status: TaskStatus;
          }[]
        | null;
    notes: PopulatedDoc<INote & Document>[];
}

export const TaskSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            required: true,
            enum: Object.values(taskStatus),
            default: taskStatus.PENDING,
        },
        project: {
            type: Types.ObjectId,
            ref: 'Project',
            required: true,
        },
        completedBy: [
            {
                user: {
                    type: Types.ObjectId,
                    ref: 'User',
                    default: null,
                },
                status: {
                    type: String,
                    required: true,
                    enum: Object.values(taskStatus),
                    default: taskStatus.PENDING,
                },
            },
        ],
        notes: [
            {
                type: Types.ObjectId,
                ref: 'Note',
                required: true,
            },
        ],
    },
    { timestamps: true },
);

TaskSchema.pre('deleteOne', { document: true }, async function () {
    const taskId = this._id?.toString();
    if (!taskId) return;
    await Note.deleteMany({ task: taskId });
});

const Task = mongoose.model<ITask>('Task', TaskSchema);

export default Task;
