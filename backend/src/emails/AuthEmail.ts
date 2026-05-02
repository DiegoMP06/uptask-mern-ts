import { transporter } from '../config/nodemailer';

interface IEMail {
    email: string;
    name: string;
    token: string;
}

export class AuthEmail {
    static sendConfirmationEmail = async ({ email, name, token }: IEMail) => {
        await transporter.sendMail({
            from: 'UpTask <admin@uptask.com>',
            to: email,
            subject: 'Confirma tu cuenta en UpTask',
            text: 'Confirma tu cuenta en UpTask',
            html: `
                <p>Hola ${name}, gracias por registrarte en UpTask</p>
                <p>Para confirmar tu cuenta, visita el siguiente enlace:</p>
                <a href="${process.env.FRONTEND_URL}/confirm-account">Confirmar cuenta</a>
                <P>Ingresa el siguiente código: <b>${token}</b></P>
                <p>Este Token es valido por 30 minutos</p>
                <p>Si tu no creaste esta cuenta, puedes ignorar este mensaje</p>
            `,
        });
    };

    static sendPasswordResetToken = async ({ email, name, token }: IEMail) => {
        await transporter.sendMail({
            from: 'UpTask <admin@uptask.com>',
            to: email,
            subject: 'Recupera tu acceso a UpTask',
            text: 'Recupera tu acceso a UpTask',
            html: `
                <p>Hola ${name}, has solicitado recuperar tu acceso a UpTask</p>
                <p>Para confirmar tu cuenta, visita el siguiente enlace:</p>
                <a href="${process.env.FRONTEND_URL}/new-password">Recuperar acceso</a>
                <P>Ingresa el siguiente código: <b>${token}</b></P>
                <p>Este Token es valido por 30 minutos</p>
                <p>Si tu no solicitaste recuperar tu acceso, puedes ignorar este mensaje</p>
            `,
        });
    };
}
