import { getTaskById } from "@/api/TaskAPI";
import { useQuery } from "@tanstack/react-query";
import { Navigate, useLocation, useParams } from "react-router"
import EditTaskModal from "./EditTaskModal";

export default function EditTaskData() {
    const location = useLocation();
    const params = useParams();
    const queryParams = new URLSearchParams(location.search);

    const projectId = params.projectId || '';
    const taskId = queryParams.get('edit-task') || '';

    const { data, isError } = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ projectId, taskId }),
        enabled: !!taskId,
        retry: false
    });

    if (isError) return <Navigate to="/404" />

    if (data) return <EditTaskModal data={data} />
}
