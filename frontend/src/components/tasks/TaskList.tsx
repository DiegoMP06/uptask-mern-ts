import type { Project, TaskProject, TaskStatus } from "@/types"
import TaskCard from "./TaskCard"
import { statusTranslations } from "@/locales"
import DropTask from "./DropTask";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateStatusTask } from "@/api/TaskAPI";
import { useParams } from "react-router";
import { toast } from "react-toastify";

type TaskListProps = {
    tasks: TaskProject[];
    canEdit: boolean
}
export default function TaskList({ tasks, canEdit }: TaskListProps) {
    type GroupedTasks = { [key in TaskStatus]: TaskProject[] }
    const params = useParams();
    const projectId = params.projectId || '';

    const queryClient = useQueryClient();

    const { mutate } = useMutation({
        mutationFn: updateStatusTask,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['project', projectId]
            })
            toast.success(data);
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    const initialStatusGroups: GroupedTasks = {
        pending: [],
        on_hold: [],
        in_progress: [],
        under_review: [],
        completed: [],
    }

    const statusStyles: { [key: string]: string } = {
        pending: "border-t-yellow-500",
        on_hold: "border-t-red-500",
        in_progress: "border-t-blue-500",
        under_review: "border-t-indigo-500",
        completed: "border-t-green-500",
    }

    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialStatusGroups);


    const handleDragEnd = (e: DragEndEvent) => {
        const { over, active } = e

        if (over && over.id) {
            const taskId = active.id.toString();
            const status = over.id.toString() as TaskStatus
            mutate({
                projectId,
                taskId,
                status,
            })

            queryClient.setQueryData(['project', projectId], (oldData: Project) => {
                const updatedTasks = oldData.tasks.map((task) => {
                    if (task._id === taskId) {
                        return { ...task, status }
                    }
                    return task
                });

                return {
                    ...oldData, tasks: updatedTasks
                }
            })
        }
    }

    return (
        <>
            <h2 className="text-5xl font-black my-10">Tareas</h2>

            <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                <DndContext onDragEnd={handleDragEnd} >
                    {Object.entries(groupedTasks).map(([status, tasks]) => (
                        <div key={status} className='min-w-75 2xl:min-w-0 2xl:w-1/5'>
                            <h3 className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusStyles[status]}`}>
                                {statusTranslations[status]}
                            </h3>

                            <DropTask status={status} />

                            <ul className='mt-5 space-y-5'>
                                {tasks.length === 0 ? (
                                    <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                                ) : (
                                    tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                                )}
                            </ul>
                        </div>
                    ))}
                </DndContext>
            </div>
        </>
    )
}
