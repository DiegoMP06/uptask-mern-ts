import { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const authenticate: RequestHandler = async (request, response, next) => {
    const bearer = request.headers.authorization;

    if (!bearer) {
        const error = new Error('Sin Autorización');
        response.status(401).json({ message: error.message });
        return;
    }

    const token = bearer.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || '');

        if (typeof decoded !== 'object' || !decoded.id) {
            const error = new Error('Token no valido');
            response.status(401).json({ message: error.message });
            return;
        }

        const user = await User.findById(decoded.id).select(
            '_id name email createdAt updatedAt',
        );

        if (!user) {
            const error = new Error('Token no valido');
            response.status(401).json({ message: error.message });
            return;
        }

        request.user = user;
        next();
    } catch {
        response.status(500).json({ message: 'Token no valido' });
    }
};
