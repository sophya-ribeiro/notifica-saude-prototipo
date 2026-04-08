import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeView from "./views/Home";
import IncidentFormView from "./views/IncidentForm";
import SuccessView from "./views/SuccessView";
import ProfessionalHome from "./views/ProfessionalHome";
import LoginView from "./views/Login";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/incidente" element={<IncidentFormView />} />
        <Route path="/sucesso" element={<SuccessView />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/profissionalHome" element={<ProfessionalHome />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;