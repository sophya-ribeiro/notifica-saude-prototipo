import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeView from "./views/Home";
import IncidentFormView from "./views/IncidentForm";
import SuccessView from "./views/SuccessView";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/incidente" element={<IncidentFormView />} />
        <Route path="/sucesso" element={<SuccessView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;