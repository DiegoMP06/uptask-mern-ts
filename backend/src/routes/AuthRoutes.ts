import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { body, param } from 'express-validator';
import { handleInputErrors } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router: Router = Router();

router.post(
    '/create-account',
    body('name').notEmpty().trim().withMessage('El nombre es requerido'),
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    body('password')
        .notEmpty()
        .withMessage('El password es requerido')
        .isLength({ min: 8 })
        .trim()
        .withMessage('El Password debe tener al menos 8 caracteres'),
    body('password_confirmation').custom((input, meta) => {
        if (input !== meta.req.body.password) {
            throw new Error('Los passwords no coinciden');
        }
        return true;
    }),
    handleInputErrors,
    AuthController.createAccount,
);

router.post(
    '/confirm-account',
    body('token')
        .trim()
        .notEmpty()
        .withMessage('El token es requerido')
        .isNumeric()
        .withMessage('El token es inválido')
        .isLength({ min: 6, max: 6 })
        .withMessage('El token es inválido'),
    handleInputErrors,
    AuthController.confirmAccount,
);

router.post(
    '/login',
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    body('password').notEmpty().withMessage('El password es requerido'),
    handleInputErrors,
    AuthController.login,
);

router.post(
    '/request-code',
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    handleInputErrors,
    AuthController.requestConfirmationAccount,
);

router.post(
    '/forgot-password',
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    handleInputErrors,
    AuthController.forgotPassword,
);

router.post(
    '/validate-token',
    body('token')
        .trim()
        .notEmpty()
        .withMessage('El token es requerido')
        .isNumeric()
        .withMessage('El token es inválido')
        .isLength({ min: 6, max: 6 })
        .withMessage('El token es inválido'),
    handleInputErrors,
    AuthController.validateToken,
);

router.post(
    '/update-password/:token',
    param('token')
        .trim()
        .notEmpty()
        .withMessage('El token es requerido')
        .isNumeric()
        .withMessage('El token es inválido')
        .isLength({ min: 6, max: 6 })
        .withMessage('El token es inválido'),
    body('password')
        .notEmpty()
        .withMessage('El password es requerido')
        .isLength({ min: 8 })
        .trim()
        .withMessage('El Password debe tener al menos 8 caracteres'),
    body('password_confirmation').custom((input, meta) => {
        if (input !== meta.req.body.password) {
            throw new Error('Los passwords no coinciden');
        }
        return true;
    }),
    handleInputErrors,
    AuthController.updatePasswordWithToken,
);

router.get('/user', authenticate, AuthController.user);

router.put(
    '/profile',
    authenticate,
    body('name').notEmpty().trim().withMessage('El nombre es requerido'),
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    handleInputErrors,
    AuthController.updateProfile,
);

router.post(
    '/update-password',
    authenticate,
    body('current_password')
        .notEmpty()
        .withMessage('El password actual es requerido'),
    body('password')
        .notEmpty()
        .withMessage('El password es requerido')
        .isLength({ min: 8 })
        .trim()
        .withMessage('El Password debe tener al menos 8 caracteres'),
    body('password_confirmation').custom((input, meta) => {
        if (input !== meta.req.body.password) {
            throw new Error('Los passwords no coinciden');
        }
        return true;
    }),
    handleInputErrors,
    AuthController.updateCurrentUserPassword,
);

router.post(
    '/check-password',
    authenticate,
    body('password').notEmpty().withMessage('El password es requerido'),
    AuthController.checkPassword,
);

export default router;
