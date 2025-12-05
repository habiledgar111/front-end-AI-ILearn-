import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Student Pages
import StudentDashboard from "./pages/student/Dashboard";
import StudentModules from "./pages/student/Modules";
import StudentModuleDetail from "./pages/student/ModuleDetail";
import StudentQuiz from "./pages/student/Quiz";
import StudentProfile from "./pages/student/Profile";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminClasses from "./pages/admin/Classes";
import AdminStudents from "./pages/admin/Students";
import AdminModules from "./pages/admin/Modules";
import AdminQuestions from "./pages/admin/Questions";
import AdminQuizzes from "./pages/admin/Quizzes";

// Mentor Pages
import MentorDashboard from "./pages/mentor/Dashboard";
import MentorClasses from "./pages/mentor/Classes";
import MentorStudents from "./pages/mentor/Students";
import MentorModules from "./pages/mentor/Modules";
import MentorQuestions from "./pages/mentor/Questions";
import MentorQuizzes from "./pages/mentor/Quizzes";
import MentorScores from "./pages/mentor/Scores";
import MentorProfile from "./pages/mentor/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* Student Routes */}
            <Route path="/student" element={<ProtectedRoute allowedRoles={["student"]} />}>
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="modules" element={<StudentModules />} />
              <Route path="modules/:id" element={<StudentModuleDetail />} />
              <Route path="quiz" element={<StudentQuiz />} />
              <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="classes" element={<AdminClasses />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="modules" element={<AdminModules />} />
              <Route path="questions" element={<AdminQuestions />} />
              <Route path="quizzes" element={<AdminQuizzes />} />
            </Route>

            {/* Mentor Routes */}
            <Route path="/mentor" element={<ProtectedRoute allowedRoles={["mentor"]} />}>
              <Route path="dashboard" element={<MentorDashboard />} />
              <Route path="classes" element={<MentorClasses />} />
              <Route path="students" element={<MentorStudents />} />
              <Route path="modules" element={<MentorModules />} />
              <Route path="questions" element={<MentorQuestions />} />
              <Route path="quizzes" element={<MentorQuizzes />} />
              <Route path="scores" element={<MentorScores />} />
              <Route path="profile" element={<MentorProfile />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
