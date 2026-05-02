import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "@/layouts/AppLayout";
import DashboardView from "@/views/DashboardView";
import CreateProjectView from "@/views/projects/CreateProjectView";
import EditProjectView from "@/views/projects/EditProjectView";
import ProjectDetailsView from "@/views/projects/ProjectDetailsView";
import AuthLayout from "@/layouts/AuthLayout";
import LoginView from "@/views/auth/LoginView";
import RegisterView from "@/views/auth/RegisterView";
import ConfirmAccountView from "@/views/auth/ConfirmAccountView";
import RequestNewCodeView from "@/views/auth/RequestNewCodeView";
import ForgotPasswordView from "@/views/auth/ForgotPasswordView";
import NewPasswordView from "@/views/auth/NewPasswordView";
import ProjectTeamView from "@/views/projects/ProjectTeamView";
import ProfileView from "@/views/profile/ProfileView";
import ChangePasswordView from "@/views/profile/ChangePasswordView";
import ProfileLayout from "@/layouts/ProfileLayout";
import NotFoundView from "@/views/404/NotFoundView";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<DashboardView />} index />
                    <Route path="/projects/create" element={<CreateProjectView />} />
                    <Route path="/projects/:projectId/edit" element={<EditProjectView />} />
                    <Route path="/projects/:projectId" element={<ProjectDetailsView />} />
                    <Route path="/projects/:projectId/team" element={<ProjectTeamView />} />

                    <Route element={<ProfileLayout />}>
                        <Route path="/profile" element={<ProfileView />} />
                        <Route path="/profile/password" element={<ChangePasswordView />} />
                    </Route>
                </Route>

                <Route element={<AuthLayout />} >
                    <Route path="/login" element={<LoginView />} />
                    <Route path="/register" element={<RegisterView />} />
                    <Route path="/confirm-account" element={<ConfirmAccountView />} />
                    <Route path="/request-code" element={<RequestNewCodeView />} />
                    <Route path="/forgot-password" element={<ForgotPasswordView />} />
                    <Route path="/new-password" element={<NewPasswordView />} />
                </Route>
                <Route element={<AuthLayout />} >
                    <Route path="*" element={<NotFoundView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}