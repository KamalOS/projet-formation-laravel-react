import { useEffect, useState } from "react";
import Table from "../Components/Table";
import ConfirmModal from "../components/ConfirmModal";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
    const [stagiaires, setStagiaires] = useState([]);
    const [isModalOpen, setModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        axios.get(`${API_URL}/stagiaires`).then((res) => setStagiaires(() => res.data));
    }, []);

    const openModal = (id) => {
        setSelectedId(id);
        setModalOpen(true);
    };

    const closeModal = () => {
        setSelectedId(null);
        setModalOpen(false);
    };

    const confirmDelete = () => {
        setStagiaires((prevStagiaires) => prevStagiaires.filter((stagiaire) => stagiaire.id !== selectedId));
        axios.delete(`${API_URL}/stagiaires/${selectedId}`);
        closeModal();
    };

    return (
        <>
            <main className="px-30 py-2">
                <Link
                    to="/ajouter"
                    className="my-4 w-3xs rounded bg-sky-600 py-2 px-4 text-sm text-white data-[hover]:bg-sky-500 data-[active]:bg-sky-700 flex gap-2 justify-center items-center"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                        <path d="M10 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM1.615 16.428a1.224 1.224 0 0 1-.569-1.175 6.002 6.002 0 0 1 11.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 0 1 7 18a9.953 9.953 0 0 1-5.385-1.572ZM16.25 5.75a.75.75 0 0 0-1.5 0v2h-2a.75.75 0 0 0 0 1.5h2v2a.75.75 0 0 0 1.5 0v-2h2a.75.75 0 0 0 0-1.5h-2v-2Z" />
                    </svg>
                    <span>Ajouter Stagiaire</span>
                </Link>
                <Table stagiaires={stagiaires} openModal={openModal} />
            </main>
            <ConfirmModal isOpen={isModalOpen} onClose={closeModal} onConfirm={confirmDelete} />
        </>
    );
}
