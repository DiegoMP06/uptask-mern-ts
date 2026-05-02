import { getFullProject } from "@/api/ProjectAPI";
import LoadingMessage from "@/components/LoadingMessage";
import AddTaskModal from "@/components/tasks/AddTaskModal";
import EditTaskData from "@/components/tasks/EditTaskData";
import TaskList from "@/components/tasks/TaskList";
import TaskModalDetails from "@/components/tasks/TaskModalDetails";
import useAuth from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router";

export default function ProjectDetailsView() {
    const { user, isLoading: authLoading } = useAuth();
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const id = params.projectId || '';

    const { data, isLoading, isError } = useQuery({
        queryKey: ['project', id],
        queryFn: () => getFullProject({ id }),
        retry: false,
    });

    const canEdit = useMemo(() => data?.manager === user?._id, [data, user])

    if (isLoading && authLoading) return <LoadingMessage />
    if (isError) return <Navigate to="/404" />

    if (data && user) return (
        <>
            <h1 className="text-5xl font-black">
                {data.project_name}
            </h1>

            <p className="text-2xl font-light text-gray-500 mt-5">
                {data.description}
            </p>

            {isManager(data.manager, user._id) && (
                <nav className="my-5 flex gap-3">
                    <button
                        onClick={() => navigate(`${location.pathname}?new-task=true`)}
                        type="button"
                        className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                    >
                        Agregar Tarea
                    </button>

                    <Link to="team" className="bg-fuchsia-600 hover:bg-fuchsia-700 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors">
                        Colaboradores
                    </Link>
                </nav>
            )}

            <TaskList tasks={data.tasks} canEdit={canEdit} />

            <AddTaskModal />
            <EditTaskData />
            <TaskModalDetails />
        </>
    )
}
