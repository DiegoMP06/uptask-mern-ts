import { Fragment } from "react";
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDraggable } from "@dnd-kit/core"
import type { TaskProject } from "@/types"
import { deleteTask } from "@/api/TaskAPI";

type TaskCardProps = {
    task: TaskProject;
    canEdit: boolean
}

export default function TaskCard({ task, canEdit }: TaskCardProps) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task._id,
    });

    const navigate = useNavigate();
    const params = useParams();
    const projectId = params.projectId || '';
    const queryClient = useQueryClient();

    const { mutate } = useMutation({
        mutationFn: deleteTask,
        onSuccess(data) {
            queryClient.invalidateQueries({
                queryKey: ['project', projectId]
            })
            toast.success(data);
        },
        onError(error) {
            toast.error(error.message);
        }
    });

    const style = transform ? {
        transform: `translateX(${transform.x}px) translateY(${transform.y}px)`,
        backgroundColor: `#fff`,
        border: `1px solid #cad5e2`,
        zIndex: 100
    } : undefined

    return (
        <li className=" bg-white border-slate-300 border flex justify-between">
            <div
                {...listeners}
                {...attributes}
                ref={setNodeRef}
                style={style}
                className="min-w-0 flex flex-col gap-y-4 p-5"
            >
                <p className="text-xl font-bold text-slate-600 text-left">
                    {task.name}
                </p>

                <p className="text-slate-500">
                    {task.description}
                </p>
            </div>

            <div className="flex shrink-0  gap-x-6 pt-5 pr-5 pb-5">
                <Menu as="div" className="relative flex-none">
                    <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                        <span className="sr-only">opciones</span>
                        <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                    </MenuButton>
                    <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
                        <MenuItems
                            className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                            <MenuItem>
                                <button
                                    onClick={() => navigate(`?view-task=${task._id}`)}
                                    type='button'
                                    className='block px-3 py-1 text-sm leading-6 text-gray-900'
                                >
                                    Ver Tarea
                                </button>
                            </MenuItem>

                            {canEdit && (
                                <>
                                    <MenuItem>
                                        <button
                                            onClick={() => navigate(`?edit-task=${task._id}`)}
                                            type='button'
                                            className='block px-3 py-1 text-sm leading-6 text-gray-900'
                                        >
                                            Editar Tarea
                                        </button>
                                    </MenuItem>

                                    <MenuItem>
                                        <button
                                            onClick={() => mutate({ projectId, taskId: task._id })}
                                            type='button'
                                            className='block px-3 py-1 text-sm leading-6 text-red-500'
                                        >
                                            Eliminar Tarea
                                        </button>
                                    </MenuItem>
                                </>
                            )}
                        </MenuItems>
                    </Transition>
                </Menu>
            </div>
        </li>
    )
}
