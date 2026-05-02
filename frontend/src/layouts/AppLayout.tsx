import 'react-toastify/dist/ReactToastify.css';

import { Link, Navigate, Outlet } from "react-router";
import Logo from "@/components/Logo";
import NavMenu from "@/components/NavMenu";
import { ToastContainer } from "react-toastify";
import useAuth from '@/hooks/useAuth';
import LoadingMessage from '@/components/LoadingMessage';

export default function AppLayout() {
    const { user, isError, isLoading } = useAuth();

    if (isLoading) return <LoadingMessage />
    if (isError && !user) return <Navigate to="/login" />
    if (user) return (
        <>
            <header className="bg-gray-800 py-5">
                <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center">
                    <div className="w-64">
                        <Link to="/">
                            <Logo />
                        </Link>
                    </div>

                    <NavMenu
                        name={user.name}
                    />
                </div>
            </header>

            <section className="max-w-screen-2xl mx-auto mt-10 p-5">
                <Outlet />
            </section>

            <footer className="py-5 ">
                <p className="text-center">
                    Todos los derechos reservados {new Date().getFullYear()} &copy;
                </p>
            </footer>

            <ToastContainer theme="colored" />
        </>
    )
}
