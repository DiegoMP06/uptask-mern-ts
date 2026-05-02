import { Fragment } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router'
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import TaskForm from './TaskForm';
import { type SubmitHandler, useForm } from 'react-hook-form';
import type { TaskFormData } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '@/api/TaskAPI';
import { toast } from 'react-toastify';

export default function AddTaskModal() {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const modalTask = queryParams.get('new-task');
    const show = modalTask?.toLowerCase() === 'true';
    const params = useParams();
    const queryClient = useQueryClient();

    const projectId = params.projectId || '';

    const initialValues: TaskFormData = {
        name: '',
        description: '',
    }

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: initialValues
    });

    const { mutate } = useMutation({
        mutationFn: createTask,
        onSuccess(message) {
            queryClient.invalidateQueries({
                queryKey: ['project', projectId]
            })
            toast.success(message);
            reset();
            navigate('', {
                replace: true
            })
        },
        onError(error) {
            toast.error(error.message);
        }
    });

    const handleCreateTask: SubmitHandler<TaskFormData> = (data) =>
        mutate({ data, projectId })

    return (
        <>
            <Transition appear show={show} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, { replace: true })}>
                    <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </TransitionChild>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <TransitionChild
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                                    <DialogTitle
                                        as="h3"
                                        className="font-black text-4xl  my-5"
                                    >
                                        Nueva Tarea
                                    </DialogTitle>

                                    <p className="text-xl font-bold">Llena el formulario y crea  {''}
                                        <span className="text-fuchsia-600">una tarea</span>
                                    </p>

                                    <form className="mt-10 space-y-3" onSubmit={handleSubmit(handleCreateTask)}>
                                        <TaskForm errors={errors} register={register} />

                                        <input type="submit" value="Crear Tarea" className="bg-fuchsia-600 w-full p-3 text-white uppercase hover:bg-fuchsia-700 font-bold cursor-pointer transition-colors" />
                                    </form>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}