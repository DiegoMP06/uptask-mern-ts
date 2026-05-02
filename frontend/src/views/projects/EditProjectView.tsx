import { getProjectById } from "@/api/ProjectAPI";
import LoadingMessage from "@/components/LoadingMessage";
import EditProjectForm from "@/components/projects/EditProjectForm";
import { useQuery } from "@tanstack/react-query";
import { Navigate, useParams } from "react-router"

export default function EditProjectView() {
    const params = useParams();

    const id = params.projectId || '';

    const { data, isLoading, isError } = useQuery({
        queryKey: ['edit-project', id],
        queryFn: () => getProjectById({ id }),
        retry: false,
    });

    if (isLoading) return <LoadingMessage />
    if (isError) return <Navigate to="/404" />

    if (data) return <EditProjectForm data={data} projectId={id} />
}
