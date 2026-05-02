import { Link } from "react-router";

export default function NotFoundView() {
    return (
        <>
            <h1 className="font-black text-ce text-4xl text-white">
                Pagina No Encontrada
            </h1>

            <p className="mt-10 text-center text-white text-xl">
                Tal vez quieras ir a {''}
                <Link className="text-fuchsia-500 font-bold" to="/">
                    Proyectos
                </Link>
            </p>
        </>
    )
}
