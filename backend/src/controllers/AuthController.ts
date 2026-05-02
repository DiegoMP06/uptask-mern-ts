import { RequestHandler } from 'express';
import User from '../models/User';
import { checkPassword, hashPassword } from '../utils/auth';
import Token from '../models/Token';
import { generateToken } from '../utils/token';
import { AuthEmail } from '../emails/AuthEmail';
import { generateJWT } from '../utils/jwt';

export class AuthController {
    static createAccount: RequestHandler = async (request, response) => {
        try {
            const { password, email, name } = request.body;

            const userExists = await User.findOne({ email });

            if (userExists) {
                const error = new Error('El usuario ya esta registrado');
                response.status(409).json({ message: error.message });
                return;
            }

            const user = new User(request.body);

            user.password = await hashPassword(password);

            const token = new Token();

            token.token = generateToken();
            token.user = user._id;

            AuthEmail.sendConfirmationEmail({
                email,
                name,
                token: token.token,
            });

            await Promise.allSettled([user.save(), token.save()]);

            response.json({
                message:
                    'Cuenta creada correctamente, revisa tu correo para confirmar tu cuenta',
            });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static confirmAccount: RequestHandler = async (request, response) => {
        try {
            const { token } = request.body;

            const tokenExists = await Token.findOne({ token });

            if (!tokenExists) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            const user = await User.findById(tokenExists.user);

            if (!user) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            user.confirmed = true;

            await Promise.allSettled([user.save(), tokenExists.deleteOne()]);

            response.json({ message: 'Cuenta confirmada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static login: RequestHandler = async (request, response) => {
        try {
            const { email, password } = request.body;

            const user = await User.findOne({ email });

            if (!user) {
                const error = new Error('El usuario no existe');
                response.status(404).json({ message: error.message });
                return;
            }

            if (!user.confirmed) {
                const token = new Token();
                token.user = user._id;
                token.token = generateToken();

                await AuthEmail.sendConfirmationEmail({
                    email: user.email,
                    name: user.name,
                    token: token.token,
                });

                await token.save();

                const error = new Error(
                    'La cuenta no ha sido confirmada, revisa tu correo para confirmarla',
                );
                response.status(401).json({ message: error.message });
                return;
            }

            const isPasswordCorrect = await checkPassword(
                password,
                user.password,
            );

            if (!isPasswordCorrect) {
                const error = new Error('Contraseña incorrecta');
                response.status(401).json({ message: error.message });
                return;
            }

            const token = generateJWT({
                id: user._id,
            });

            response.json({ token });
        } catch {
            response.json({ message: 'Hubo un error' });
        }
    };

    static requestConfirmationAccount: RequestHandler = async (
        request,
        response,
    ) => {
        try {
            const { email } = request.body;

            const user = await User.findOne({ email });

            if (!user) {
                const error = new Error('El usuario no existe');
                response.status(404).json({ message: error.message });
                return;
            }

            if (user.confirmed) {
                const error = new Error('La cuenta ya ha sido confirmada');
                response.status(403).json({ message: error.message });
                return;
            }

            const token = new Token();

            token.token = generateToken();
            token.user = user._id;

            AuthEmail.sendConfirmationEmail({
                email,
                name: user.name,
                token: token.token,
            });

            await token.save();

            response.json({
                message:
                    'Se envió un correo para confirmar tu cuenta, revisa tu correo',
            });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static forgotPassword: RequestHandler = async (request, response) => {
        try {
            const { email } = request.body;

            const user = await User.findOne({ email });

            if (!user) {
                const error = new Error('El usuario no existe');
                response.status(404).json({ message: error.message });
                return;
            }

            const token = new Token();

            token.token = generateToken();
            token.user = user._id;
            await token.save();

            AuthEmail.sendPasswordResetToken({
                email,
                name: user.name,
                token: token.token,
            });

            response.json({
                message:
                    'Se envió un correo para recuperar tu contraseña, revisa tu correo',
            });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static validateToken: RequestHandler = async (request, response) => {
        try {
            const { token } = request.body;

            const tokenExists = await Token.findOne({ token });

            if (!tokenExists) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            const user = await User.findById(tokenExists.user);

            if (!user) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            response.json({
                message: 'Token valido, puedes cambiar tu contraseña',
            });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static updatePasswordWithToken: RequestHandler = async (
        request,
        response,
    ) => {
        try {
            const { token } = request.params;
            const { password } = request.body;

            const tokenExists = await Token.findOne({ token });

            if (!tokenExists) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            const user = await User.findById(tokenExists.user);

            if (!user) {
                const error = new Error('Token no valido');
                response.status(404).json({ message: error.message });
                return;
            }

            user.password = await hashPassword(password);

            await Promise.allSettled([user.save(), tokenExists.deleteOne()]);

            response.json({
                message: 'Contraseña actualizada correctamente',
            });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static user: RequestHandler = (request, response) => {
        response.json(request.user);
    };

    static updateProfile: RequestHandler = async (request, response) => {
        const { email, name } = request.body;
        const { user } = request;

        const userExists = await User.findOne({ email });

        if (userExists && userExists.id.toString() !== user!._id.toString()) {
            const error = new Error('El email ya esta en uso');
            response.status(409).json({ message: error.message });
            return;
        }

        user!.name = name;
        user!.email = email;

        try {
            await user?.save();
            response.json({ message: 'Perfil actualizado correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static updateCurrentUserPassword: RequestHandler = async (
        request,
        response,
    ) => {
        const { password, current_password } = request.body;
        try {
            const user = await User.findById(request.user!._id);

            const isPasswordCorrect = await checkPassword(
                current_password,
                user?.password || '',
            );

            if (!isPasswordCorrect) {
                const error = new Error('La contraseña actual no es correcta');
                response.status(401).json({ message: error.message });
                return;
            }

            user!.password = await hashPassword(password);

            await user?.save();

            response.json({ message: 'Contraseña actualizada correctamente' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };

    static checkPassword: RequestHandler = async (request, response) => {
        const { password } = request.body;

        try {
            const user = await User.findById(request.user!._id);

            const isPasswordCorrect = await checkPassword(
                password,
                user?.password || '',
            );

            if (!isPasswordCorrect) {
                const error = new Error('La contraseña es incorrecta');
                response.status(401).json({ message: error.message });
                return;
            }

            response.json({ message: 'Password Correcto' });
        } catch {
            response.status(500).json({ message: 'Hubo un error' });
        }
    };
}
