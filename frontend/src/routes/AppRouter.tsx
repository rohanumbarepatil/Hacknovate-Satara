import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { AppShell } from "@/layouts/AppShell";
import { LoginPage } from "@/pages/Login";
import { DashboardPage } from "@/pages/Dashboard";
import { SOSPage } from "@/pages/SOS";
import { MapsPage } from "@/pages/Maps";
import { EmergencyContactsPage } from "@/pages/EmergencyContacts";
import { IncidentReportPage } from "@/pages/IncidentReport";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center">Loading...</div>;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

export const AppRouter = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <PublicRoute>
          <LoginPage />
        </PublicRoute>
      }
    />
    <Route
      element={
        <ProtectedRoute>
          <AppShell />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/sos" element={<SOSPage />} />
      <Route path="/maps" element={<MapsPage />} />
      <Route path="/contacts" element={<EmergencyContactsPage />} />
      <Route path="/incident-report" element={<IncidentReportPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);
