import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import "./Pages/Home.css";
import About from "./Pages/About";
import "./Pages/About.css";
import Projects from "./Pages/Projects";
import "./Pages/Projects.css";
import Contact from "./Pages/Contact";
import "./Pages/Cantact.css";
import Navbar from "./component/Navbar";
import "./component/Navbar.css";
import "./component/Footer.css";
import Footer from "./component/Footer";
import ScrollProgress from "./component/ScrollProgress";
import Experience from "./Pages/Experience";
import { LanguageProvider } from "./component/LanguageContext";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <ScrollProgress />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
