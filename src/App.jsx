import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomCursor from "./CustomCursor";
import ScrollToTop from "./ScrollToTop";
import Navbar from "./pages/Navbar/Navbar";
import Footer from "./pages/Footer/Footer";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Classes from "./pages/Classes/Classes";
import Blog from "./pages/Blog/Blog";
import Join from "./pages/Join/Join";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/classes" element={<Classes />}></Route>
        <Route path="/blog" element={<Blog />}></Route>
        <Route path="/join" element={<Join />}></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
