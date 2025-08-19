// src/App.jsx 
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Páginas
import Laurel from "./pages/Laurel";
import Mujer from "./pages/Mujer";
import Hombre from "./pages/Hombre";
import Contacto from "./pages/Contacto";
import Diseños from "./pages/Disenos";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Laurel />} />
        <Route path="/mujer" element={<Mujer />} />
        <Route path="/hombre" element={<Hombre />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/disenos" element={<Diseños />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
