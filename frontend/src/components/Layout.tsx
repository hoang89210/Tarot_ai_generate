import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="text-center text-gray-600 text-sm py-6 border-t border-gray-800">
        Tarot Forge &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
