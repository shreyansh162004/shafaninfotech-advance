import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Products from "../components/Products";
import Reviews from "../components/Reviews";

const HomePage = () => {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Reviews />
    </main>
  );
};

export default HomePage;
