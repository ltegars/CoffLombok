import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop"; // sesuaikan path import
import Home from "./pages/Home/Home";

import Navbar from "./components/Navbar";
import Footer from ".//components/Footer";

// Route selain Home dimuat malas (code-splitting): bundle awal hanya
// berisi halaman Home, sehingga hero tidak menunggu parse data Brands/
// About/Contact.
const Brands = lazy(() => import("./pages/Brands/Brands"));
const About = lazy(() => import("./pages/About/About"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

function App() {
  return (
    <Router>
      {/* Pasang di sini, di dalam <Router> tetapi di luar <Routes> */}

      <ScrollToTop />
      <Navbar />
      <Suspense
        fallback={<div className="min-h-screen bg-[#F6F3EF]" aria-hidden="true" />}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <Footer />
    </Router>
  );
}

export default App;
