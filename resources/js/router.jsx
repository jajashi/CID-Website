import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


// Pages
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Recommended from "./pages/Recommended";
import Updates from "./pages/Updates";
import Research from "./pages/Research";
import ChatBot from "./pages/Chatbot";
import Borrow from "./pages/Borrow";
import Feedback from "./pages/Feedback";

// Admin Pages 
import AdminDashboard from "./pages/AdminDashboard";
import Borrows from "./pages/Borrows";
import ResearchUpload from "./pages/ResearchUpload";

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Protected User Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recommended"
          element={
            <ProtectedRoute>
              <Recommended />
            </ProtectedRoute>
          }
        />
        <Route
          path="/updates"
          element={
            <ProtectedRoute>
              <Updates />
            </ProtectedRoute>
          }
        />
        <Route
          path="/research"
          element={
            <ProtectedRoute>
              <Research />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatBot />
            </ProtectedRoute>
          }
        />
        <Route
          path="/borrow"
          element={
            <ProtectedRoute>
              <Borrow />
            </ProtectedRoute>
          }
        />
        <Route
          path="/feedback"
          element={
            <ProtectedRoute>
              <Feedback />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/borrows"
          element={
            <AdminRoute>
              <Borrows />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/research"
          element={
            <AdminRoute>
              <ResearchUpload />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/updates"
          element={
            <AdminRoute>
              <Updates />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/feedback"
          element={
            <AdminRoute>
              <Feedback />
            </AdminRoute>
          }
        />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
