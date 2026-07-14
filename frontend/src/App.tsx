import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Generator from "./pages/Generator";
import Landing from "./pages/Landing";
import Reading from "./pages/Reading";
import { useAuthStore } from "./store/authStore";

export default function App() {
  const loadFromStorage = useAuthStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/generate" element={<Generator />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/readings/:id" element={<Reading />} />
      </Route>
    </Routes>
  );
}
