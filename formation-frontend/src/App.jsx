import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home";
import "./App.css";
import NavBar from "./Components/NavBar";
import AjouterStagiaire from "./pages/AjouterStagiaire";
import EditerStagiaire from "./pages/EditerStagiaire";

export default function App() {
    return (
        <Router>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/ajouter" element={<AjouterStagiaire />} />
                <Route path="/editer/:id" element={<EditerStagiaire />} />
            </Routes>
        </Router>
    );
}
