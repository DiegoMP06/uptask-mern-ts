import mongoose, { Schema, Document, PopulatedDoc, Types } from 'mongoose';
import Task, { ITask } from './Task';
import { IUser } from './User';
import Note from './Note';

export interface IProject extends Document {
    project_name: string;
    client_name: string;
    description: string;
    tasks: PopulatedDoc<ITask & Document>[];
    manager: PopulatedDoc<IUser & Document>;
    team_members: PopulatedDoc<IUser & Document>[];
}

export const ProjectSchema: Schema = new Schema(
    {
        project_name: {
            type: String,
            required: true,
            trim: true,
        },
        client_name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        tasks: [
            {
                type: Types.ObjectId,
                ref: 'Task',
                required: true,
            },
        ],
        manager: {
            type: Types.ObjectId,
            ref: 'User',
            required: true,
        },
        team_members: [
            {
                type: Types.ObjectId,
                ref: 'User',
                required: true,
            },
        ],
    },
    { timestamps: true },
);

ProjectSchema.pre('deleteOne', { document: true }, async function () {
    const projectId = this._id?.toString();
    if (!projectId) return;
    const tasks = await Task.find({ project: projectId });

    for (const task of tasks) {
        await Note.deleteMany({ task: task.id });
    }

    await Task.deleteMany({ project: projectId });
});

const Project = mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
