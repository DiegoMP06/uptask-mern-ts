import { z } from "zod";

export type NotificationAPI = {
    message: string;
};

export const AuthSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    current_password: z.string(),
    password: z.string(),
    password_confirmation: z.string(),
    token: z.string(),
});

export type Auth = z.infer<typeof AuthSchema>;

export type UserLoginForm = Pick<Auth, "email" | "password">;
export type UserRegistrationForm = Pick<
    Auth,
    "name" | "email" | "password" | "password_confirmation"
>;
export type ConfirmToken = Pick<Auth, "token">;
export type RequestConfirmationCodeForm = Pick<Auth, "email">;
export type ForgotPasswordForm = Pick<Auth, "email">;
export type NewPasswordForm = Pick<Auth, "password" | "password_confirmation">;
export type CheckPasswordForm = Pick<Auth, "password">;
export type UpdateCurrentUserPasswordForm = Pick<
    Auth,
    "current_password" | "password" | "password_confirmation"
>;

export const UserSchema = AuthSchema.pick({
    name: true,
    email: true,
}).extend({
    _id: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

export type User = z.infer<typeof UserSchema>;
export type UserProfileForm = Pick<User, "name" | "email">;

export const NoteSchema = z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: UserSchema.pick({ _id: true, name: true }),
    task: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

export type Note = z.infer<typeof NoteSchema>;
export type NoteFormData = Pick<Note, "content">;

export const TaskStatusSchema = z.enum([
    "pending",
    "on_hold",
    "in_progress",
    "under_review",
    "completed",
]);

export const TaskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    status: TaskStatusSchema,
    project: z.string(),
    completedBy: z
        .array(
            z.object({
                _id: z.string(),
                user: z.string().or(UserSchema.pick({ _id: true, name: true })),
                status: TaskStatusSchema,
            }),
        )
        .or(z.null()),
    notes: z.array(NoteSchema.or(z.string())),
    createdAt: z.string(),
    updatedAt: z.string(),
});

export const TaskProjectSchema = TaskSchema.pick({
    _id: true,
    name: true,
    description: true,
    status: true,
    createdAt: true,
    updatedAt: true,
});

export type TaskProject = z.infer<typeof TaskProjectSchema>;

export type TaskStatus = z.infer<typeof TaskStatusSchema>;
export type Task = z.infer<typeof TaskSchema>;

export const ProjectSchema = z.object({
    _id: z.string(),
    project_name: z.string(),
    client_name: z.string(),
    description: z.string(),
    manager: z.string(),
    tasks: z.array(TaskProjectSchema),
    // team_members: z.array(UserSchema.pick({ _id: true, name: true })),
});

export type Project = z.infer<typeof ProjectSchema>;

export const DashboardProjectSchema = z.array(
    ProjectSchema.pick({
        _id: true,
        project_name: true,
        client_name: true,
        description: true,
        manager: true,
    }),
);

export const EditProjectSchema = ProjectSchema.pick({
    _id: true,
    project_name: true,
    client_name: true,
    description: true,
});

export type EditProject = z.infer<typeof EditProjectSchema>;

export type ProjectFormData = Pick<
    Project,
    "client_name" | "project_name" | "description"
>;

export type TaskFormData = Pick<Task, "name" | "description">;

export const TeamMemberSchema = UserSchema.pick({
    _id: true,
    name: true,
    email: true,
});

export const TeamMembersSchema = z.array(TeamMemberSchema);

export type TeamMember = z.infer<typeof TeamMemberSchema>;

export type TeamMemberForm = Pick<TeamMember, "email">;
