import { Router } from 'express';
import { body, param } from 'express-validator';
import { ProjectController } from '../controllers/ProjectController';
import { handleInputErrors } from '../middleware/validation';
import { TaskController } from '../controllers/TaskController';
import {
    isManagerProject,
    projectExists,
    hasAuthorization,
} from '../middleware/project';
import { taskStatus } from '../models/Task';
import { taskBelongsToProject, taskExists } from '../middleware/task';
import { authenticate } from '../middleware/auth';
import { TeamController } from '../controllers/TeamController';
import { NoteController } from '../controllers/NoteController';
import { noteBelongsToTask, noteExists } from '../middleware/note';

const router: Router = Router();

router.use(authenticate);

router.param('projectId', projectExists);
router.param('taskId', taskExists);
router.param('taskId', taskBelongsToProject);
router.param('noteId', noteExists);
router.param('noteId', noteBelongsToTask);

router
    .route('/')
    .get(ProjectController.getAllProjects)
    .post(
        body('project_name')
            .notEmpty()
            .trim()
            .withMessage('El nombre del proyecto es requerido'),
        body('client_name')
            .notEmpty()
            .trim()
            .withMessage('El nombre del cliente es requerido'),
        body('description')
            .notEmpty()
            .trim()
            .withMessage('La descripción es requerida'),
        handleInputErrors,
        ProjectController.createProject,
    );

router
    .route('/:projectId')
    .get(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        hasAuthorization,
        ProjectController.getProjectById,
    )
    .put(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        body('project_name')
            .notEmpty()
            .trim()
            .withMessage('El nombre del proyecto es requerido'),
        body('client_name')
            .notEmpty()
            .trim()
            .withMessage('El nombre del cliente es requerido'),
        body('description')
            .notEmpty()
            .trim()
            .withMessage('La descripción es requerida'),
        handleInputErrors,
        isManagerProject,
        ProjectController.updateProject,
    )
    .delete(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        isManagerProject,
        ProjectController.deleteProject,
    );

router
    .route('/:projectId/tasks')
    .get(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        hasAuthorization,
        TaskController.getProjectTasks,
    )
    .post(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        body('name')
            .notEmpty()
            .trim()
            .withMessage('El nombre de la tarea es requerido'),
        body('description')
            .notEmpty()
            .trim()
            .withMessage('La descripción es requerida'),
        handleInputErrors,
        isManagerProject,
        TaskController.createTask,
    );

router
    .route('/:projectId/tasks/:taskId')
    .get(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        param('taskId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        hasAuthorization,
        TaskController.getTaskById,
    )
    .put(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        param('taskId').isMongoId().withMessage('El id no es válido'),
        body('name')
            .notEmpty()
            .trim()
            .withMessage('El nombre de la tarea es requerido'),
        body('description')
            .notEmpty()
            .trim()
            .withMessage('La descripción es requerida'),
        handleInputErrors,
        isManagerProject,
        TaskController.updateTask,
    )
    .delete(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        param('taskId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        isManagerProject,
        TaskController.deleteTask,
    );

router.post(
    '/:projectId/tasks/:taskId/status',
    param('projectId').isMongoId().withMessage('El id no es válido'),
    param('taskId').isMongoId().withMessage('El id no es válido'),
    body('status')
        .notEmpty()
        .withMessage('El Estatus es requerido')
        .isIn(Object.values(taskStatus))
        .withMessage('El Estatus no es válido'),
    handleInputErrors,
    hasAuthorization,
    TaskController.updateTaskStatus,
);

router.post(
    '/:projectId/team/find',
    param('projectId').isMongoId().withMessage('El id no es válido'),
    body('email')
        .notEmpty()
        .trim()
        .withMessage('El email es requerido')
        .toLowerCase()
        .isEmail()
        .withMessage('El email no es válido'),
    handleInputErrors,
    isManagerProject,
    TeamController.findTeamMemberByEmail,
);

router.get(
    '/:projectId/team',
    param('projectId')
        .notEmpty()
        .withMessage('El id es requerido')
        .isMongoId()
        .withMessage('El id no es válido'),
    handleInputErrors,
    hasAuthorization,
    TeamController.getProjectMembers,
);

router.post(
    '/:projectId/team',
    param('projectId')
        .notEmpty()
        .withMessage('El id es requerido')
        .isMongoId()
        .withMessage('El id no es válido'),
    body('id')
        .notEmpty()
        .withMessage('El id es requerido')
        .isMongoId()
        .withMessage('El id no es válido'),
    handleInputErrors,
    isManagerProject,
    TeamController.addMemberById,
);

router.delete(
    '/:projectId/team/:userId',
    param('projectId')
        .notEmpty()
        .withMessage('El id es requerido')
        .isMongoId()
        .withMessage('El id no es válido'),
    param('userId')
        .notEmpty()
        .withMessage('El id es requerido')
        .isMongoId()
        .withMessage('El id no es válido'),
    handleInputErrors,
    isManagerProject,
    TeamController.removeMemberById,
);

router
    .route('/:projectId/tasks/:taskId/notes')
    .get(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        param('taskId').isMongoId().withMessage('El id no es válido'),
        handleInputErrors,
        hasAuthorization,
        NoteController.getTaskNotes,
    )
    .post(
        param('projectId').isMongoId().withMessage('El id no es válido'),
        param('taskId').isMongoId().withMessage('El id no es válido'),
        body('content')
            .notEmpty()
            .trim()
            .withMessage('El contenido de la nota es requerido'),
        handleInputErrors,
        hasAuthorization,
        NoteController.createNote,
    );

router.delete(
    '/:projectId/tasks/:taskId/notes/:noteId',
    param('projectId').isMongoId().withMessage('El id no es válido'),
    param('taskId').isMongoId().withMessage('El id no es válido'),
    param('noteId').isMongoId().withMessage('El id no es válido'),
    handleInputErrors,
    hasAuthorization,
    NoteController.deleteNote,
);

export default router;
