import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Index from "./pages/Index";
import CalendarPage from "./pages/Calendar";
import GeneratorPage from "./pages/Generator";
import HooksPage from "./pages/Hooks";
import ScriptGenerator from "./pages/ScriptGenerator";
import PricingPage from "./pages/Pricing";
import ProfilePage from "./pages/Profile";
import LoginPage from "./pages/Login";
import BrandKit from "./pages/BrandKit";
import AnalyticsPage from "./pages/Analytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
    <Route path="/calendar" element={<ProtectedRoute><CalendarPage /></ProtectedRoute>} />
    <Route path="/generate" element={<ProtectedRoute><GeneratorPage /></ProtectedRoute>} />
    <Route path="/scripts" element={<ProtectedRoute><ScriptGenerator /></ProtectedRoute>} />
    <Route path="/hooks" element={<ProtectedRoute><HooksPage /></ProtectedRoute>} />
    <Route path="/pricing" element={<ProtectedRoute><PricingPage /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
    <Route path="/brand" element={<ProtectedRoute><BrandKit /></ProtectedRoute>} />
    <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;