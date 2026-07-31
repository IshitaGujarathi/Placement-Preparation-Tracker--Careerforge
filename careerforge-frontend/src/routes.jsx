import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Dsa from "./pages/Dsa";
import StudyLogs from "./pages/StudyLogs";
import Interviews from "./pages/Interviews";
import Certifications from "./pages/Certifications";
import Profile from "./pages/Profile";
import AiAssistant from "./pages/AiAssistant";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

const RoutesComponent = ({ mode, toggleTheme }) => {

  const withLayout = (page) => (
    <ProtectedRoute>
      <DashboardLayout mode={mode} toggleTheme={toggleTheme}>
        {page}
      </DashboardLayout>
    </ProtectedRoute>
  );

  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />


      {/* Protected Routes */}

      <Route path="/dashboard" element={withLayout(<Dashboard />)} />

      <Route path="/projects" element={withLayout(<Projects />)} />

      <Route path="/dsa" element={withLayout(<Dsa />)} />

      <Route path="/studylogs" element={withLayout(<StudyLogs />)} />

      <Route path="/interviews" element={withLayout(<Interviews />)} />

      <Route path="/certifications" element={withLayout(<Certifications />)} />

      <Route path="/profile" element={withLayout(<Profile />)} />

      <Route path="/ai" element={withLayout(<AiAssistant />)} />

      <Route path="*" element={<h1>404 Page Not Found</h1>} />

    </Routes>
  );
};

export default RoutesComponent;
