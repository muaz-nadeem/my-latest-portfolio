import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home5Page from "@/pages/Home5Page";
import NotFoundPage from "@/pages/NotFoundPage";
import ProjectsPage from "@/pages/ProjectsPage";

export default function App() {
  const { pathname } = useLocation();
  return (
    <Routes>
      <Route element={<MainLayout key={pathname} />}>
        <Route path="/" element={<Home5Page />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Route>
      <Route path="/index-5" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
