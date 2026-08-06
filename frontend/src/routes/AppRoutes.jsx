import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Habits from "../pages/Habits";
import Upgrade from "../pages/Upgrade";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
     <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/habits"
  element={
    <ProtectedRoute>
      <Habits />

    </ProtectedRoute>
  }
/>
<Route
  path="/upgrade"
  element={
    <ProtectedRoute>
      <Upgrade />
    </ProtectedRoute>
  }
/>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;