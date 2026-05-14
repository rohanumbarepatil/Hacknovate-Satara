import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/common/Navbar";

export const AppShell = () => (
  <div className="min-h-screen bg-matte">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-6">
      <Outlet />
    </main>
  </div>
);
