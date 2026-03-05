import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "./components/Navbar";
import HRLayout from "./components/HRLayout";
import Index from "./pages/Index";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import ApplicantPortal from "./pages/ApplicantPortal";
import HRDashboard from "./pages/HRDashboard";
import HRManageJobs from "./pages/HRManageJobs";
import HRAnalytics from "./pages/HRAnalytics";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();
  const isHRRoute = location.pathname.startsWith("/hr");

  return (
    <>
      {!isHRRoute && <Navbar />}
      <Routes>
        {/* Applicant-facing routes */}
        <Route path="/" element={<Index />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/applicant" element={<ApplicantPortal />} />
        <Route path="/login" element={<Login />} />

        {/* HR Admin routes - wrapped in HRLayout */}
        <Route path="/hr" element={<HRLayout><HRDashboard /></HRLayout>} />
        <Route path="/hr/jobs" element={<HRLayout><HRManageJobs /></HRLayout>} />
        <Route path="/hr/analytics" element={<HRLayout><HRAnalytics /></HRLayout>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
