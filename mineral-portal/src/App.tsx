import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PostPage from "./components/layout/PostPage";
import ViajesLandingPage from "./components/layout/ViajesLandingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/viajes" replace />} />
        <Route path="/viajes" element={<ViajesLandingPage />} />
        <Route path="/:section/:slug" element={<PostPage />} />
        <Route path="*" element={<Navigate to="/viajes" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
