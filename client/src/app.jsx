
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ReadingListProvider } from "./context/ReadingListContext";

import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SpaceBookingPage from "./pages/SpaceBookingPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <ReadingListProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/book-space"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ReadingListProvider>
  );
}

export default App;
