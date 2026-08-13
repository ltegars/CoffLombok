import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop"; // sesuaikan path import
import Home from "./pages/Home/Home";
import Brands from "./pages/Brands/Brands";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";

import Navbar from "./components/Navbar";
import Footer from ".//components/Footer";

function App() {
  return (
    <Router>
      {/* Pasang di sini, di dalam <Router> tetapi di luar <Routes> */}

      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
