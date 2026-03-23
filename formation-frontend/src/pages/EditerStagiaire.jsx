import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function EditerStagiaire() {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        id: "",
        cne: "",
        nom: "",
        prenom: "",
        date_naissance: "",
    });
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`${API_URL}/stagiaires/${id}`).then((res) => setFormData(res.data));
    }, [id]);

    const handleChange = (e) => {
        setFormData(() => ({ ...formData, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`${API_URL}/stagiaires/${id}`, formData).then(() => navigate("/"));
    };

    return (
        <form className="flex justify-center items-center" onSubmit={handleSubmit}>
            <div className="w-lg">
                <div className="space-y-12">
                    <div className="border-b border-gray-900/10">
                        <h2 className="text-4xl mb-4 font-semibold text-white-900">Editer Stagiaire</h2>
                        <p className="mt-1 text-sm/6 text-white-600">S'il vous plaît être responsable.</p>
                    </div>

                    <div className="border-b border-gray-900/10 space-y-7">
                        <div className="max-w-xs sm:col-span-2 sm:col-start-1">
                            <label htmlFor="cne" className="block text-sm/6 font-medium text-white-900">
                                CNE
                            </label>
                            <div className="mt-2">
                                <input
                                    id="cne"
                                    name="cne"
                                    type="text"
                                    autoComplete="address-level2"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-white-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                    placeholder="M1384256532"
                                    onChange={handleChange}
                                    value={formData.cne}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="nom" className="block text-sm/6 font-medium text-white-900">
                                Nom
                            </label>
                            <div className="mt-2">
                                <input
                                    id="nom"
                                    name="nom"
                                    type="text"
                                    autoComplete="given-name"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-white-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                    placeholder="John"
                                    onChange={handleChange}
                                    value={formData.nom}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="prenom" className="block text-sm/6 font-medium text-white-900">
                                Prénom
                            </label>
                            <div className="mt-2">
                                <input
                                    id="prenom"
                                    name="prenom"
                                    type="text"
                                    autoComplete="given-name"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-white-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                    placeholder="Doe"
                                    onChange={handleChange}
                                    value={formData.prenom}
                                />
                            </div>
                        </div>

                        <div className="max-w-xs sm:col-span-2 sm:col-start-1">
                            <label htmlFor="date_naissance" className="block text-sm/6 font-medium text-white-900">
                                Date de naissance
                            </label>
                            <div className="mt-2">
                                <input
                                    id="date_naissance"
                                    name="date_naissance"
                                    type="date"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-white-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                    onChange={handleChange}
                                    value={formData.date_naissance}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-x-6">
                    <Link to="/" type="button" className="text-sm/6 font-semibold text-white-900">
                        Annuler
                    </Link>
                    <button
                        type="submit"
                        className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        Enregistrer
                    </button>
                </div>
            </div>
        </form>
    );
}
