import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Container from "@mui/material/Container";
import Home from "./pages/Home";
import RedirectPage from "./pages/RedirectPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* This catches /abc123 and redirects */}
          <Route path="/:shortCode" element={<RedirectPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
