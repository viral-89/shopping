import React from "react";
import ProductBar from "../Components/ProductBar";
import Hero from "../Components/Home/Hero";
import DeatilsBar from "../Components/DetailsBar";
import CategoryBar from "../Components/CategoryBar";
import Offer from "../Components/Home/Offer";
import DealCard from "../ui/DealCard";
import DealBar from "../Components/Home/DealBar";
import DiscountBar from "../Components/DiscountBar";
import Newsletter from "../Components/NewsLetter";
import ContactUs from "../Components/Home/ContactUs";
import About from "./About";

const Home = () => {
  return (
    <div>
      <Hero />
      <DeatilsBar />
      <CategoryBar />
      <ProductBar />
      <Offer />
      <DealBar/>
      <DiscountBar/>
      <Newsletter/>
      <ContactUs/>
      <About/>

    </div>
  );
};

export default Home;
