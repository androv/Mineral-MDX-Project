import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./components/layout/HomePage";
import ViajesPostPage from "./components/layout/PostPage";
import ViajesLandingPage from "./components/layout/ViajesLandingPage";
import VisionesLandingPage from "./components/layout/VisionesLandingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/viajes" element={<ViajesLandingPage />} />
        <Route path="/visiones" element={<VisionesLandingPage />} />
        <Route path="/:section/:slug" element={<ViajesPostPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
