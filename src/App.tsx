import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeView from "./views/Home";
import IncidentFormView from "./views/IncidentForm";
import SuccessView from "./views/SuccessView";
import ProfessionalHome from "./views/ProfessionalHome";
import LoginView from "./views/Login";
import IncidentDetails from "./views/IncidentDetails";
import IncidentDetailsClassificado from "./views/IncidentDetailsClassificado";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/incidente" element={<IncidentFormView />} />
        <Route path="/sucesso" element={<SuccessView />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/profissionalHome" element={<ProfessionalHome />} />
        <Route path="/incidentDetails" element={<IncidentDetails />} />
        <Route path="/incidentDetailsClassificado" element={<IncidentDetailsClassificado />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;