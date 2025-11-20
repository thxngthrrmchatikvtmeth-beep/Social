// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState } from "react";

import Homepage from "./Homepage";   // ใช้แสดง mentions
import Dashboard from "./Dashboard";
import Trends from "./Trends";
import Notifications from "./Notifications";
import Pageone from "./Pageone";     // หน้า login
import Keywords from "./Keywords";     // หน้า Trends ใหม่

// component เช็ก login
function RequireAuth({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* เริ่มต้นให้ redirect ไปที่ /login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* หน้า Login */}
        <Route
          path="/login"
          element={<Pageone onLogin={() => setIsLoggedIn(true)} />}
        />

        {/* Mentions ใช้ Homepage เดิม */}
        <Route
          path="/mentions"
          element={
            <RequireAuth isLoggedIn={isLoggedIn}>
              <Homepage />
            </RequireAuth>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth isLoggedIn={isLoggedIn}>
              <Dashboard />
            </RequireAuth>
          }
        />

        {/* Trends เดิม */}
        <Route
          path="/trends"
          element={
            <RequireAuth isLoggedIn={isLoggedIn}>
              <Trends />
            </RequireAuth>
          }
        />

        {/* Notifications */}
        <Route
          path="/notifications"
          element={
            <RequireAuth isLoggedIn={isLoggedIn}>
              <Notifications />
            </RequireAuth>
          }
        />

        {/* ✅ keywords ใหม่ (เมนูที่สร้างเพิ่ม) */}
        <Route
          path="/keywords"         // ให้ Link ใน sidebar ชี้ path นี้
          element={
            <RequireAuth isLoggedIn={isLoggedIn}>
              <Keywords />
            </RequireAuth>
          }
        />

        {/* กัน path แปลก ๆ → กลับไป login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
