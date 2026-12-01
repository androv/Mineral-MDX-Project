import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PostPage from "./components/layout/PostPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/viajes/index" replace />} />
        <Route path="/:section/:slug" element={<PostPage />} />
        <Route path="*" element={<Navigate to="/viajes/index" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
