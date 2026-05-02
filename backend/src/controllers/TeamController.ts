import { RequestHandler } from 'express';
import User from '../models/User';

export class TeamController {
    static findTeamMemberByEmail: RequestHandler = async (
        request,
        response,
    ) => {
        const { email } = request.body;
        const { project } = request;

        try {
            const user = await User.findOne({ email }).select(
                '_id name email confirmed',
            );

            if (!user) {
                const error = new Error('El usuario no existe');
                response.status(404).json({ message: error.message });
                return;
            }

            if (!user.confirmed) {
                const error = new Error('El usuario no esta confirmado');
                response.status(401).json({ message: error.message });
                return;
            }

            if (user.email === request.user?.email) {
                const error = new Error('No puedes agregarte a ti mismo');
                response.status(409).json({ message: error.message });
                return;
            }

            if (
                project.team_members.some(
                    (member) => member?.toString() === user.id.toString(),
                )
            ) {
                const error = new Error('El usuario ya pertenece al equipo');
                response.status(409).json({ message: error.message });
                return;
            }

            response.json(user);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static getProjectMembers: RequestHandler = async (request, response) => {
        const { project } = request;

        try {
            await project.populate({
                path: 'team_members',
                select: '_id name email',
            });

            response.json(project.team_members);
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static addMemberById: RequestHandler = async (request, response) => {
        const { id } = request.body;
        const { project } = request;

        try {
            const user = await User.findById(id).select('_id confirmed email');

            if (!user) {
                const error = new Error('El usuario no existe');
                response.status(404).json({ message: error.message });
                return;
            }

            if (!user.confirmed) {
                const error = new Error('El usuario no esta confirmado');
                response.status(401).json({ message: error.message });
                return;
            }

            if (user.email === request.user?.email) {
                const error = new Error('No puedes agregarte a ti mismo');
                response.status(409).json({ message: error.message });
                return;
            }

            if (
                project.team_members.some(
                    (member) => member?.toString() === id.toString(),
                )
            ) {
                const error = new Error('El usuario ya pertenece al equipo');
                response.status(409).json({ message: error.message });
                return;
            }

            project.team_members.push(user._id);

            await project.save();

            response.json({ message: 'Usuario agregado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static removeMemberById: RequestHandler = async (request, response) => {
        const { userId } = request.params;
        const { project } = request;

        try {
            if (
                !project.team_members.some(
                    (member) => member?.toString() === userId.toString(),
                )
            ) {
                const error = new Error('El usuario no pertenece al equipo');
                response.status(409).json({ message: error.message });
                return;
            }

            project.team_members = project.team_members.filter(
                (member) => member?.toString() !== userId.toString(),
            );

            await project.save();

            response.json({ message: 'Usuario eliminado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };
}
