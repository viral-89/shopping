import React from "react";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Product from "./Pages/Product";
import Navbar from "./Layout/Navbar";
import Footer from "./Layout/Footer";
import Shop from "./Pages/Shop";
import Collections from "./Pages/Collections";
import ContactUs from "./Components/Home/ContactUs";
import About from "./Pages/About";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collections />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/shop/:collection" element={<Shop />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
