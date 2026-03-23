import { Link } from "react-router-dom";
import logo from "../assets/OFPPT_Logo.png";

export default function NavBar() {
    return (
        <nav className="mb-7 border-gray-200 bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={logo} className="h-8" alt="OFPPT Logo" />
                    <h1 className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Gestion Stagiaires</h1>
                </Link>
            </div>
        </nav>
    );
}
