import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Blog from "../components/Blog";
import Reservation from "../components/Reservation";
import Contact from "../components/Contact";
import Layout from "../components/Layout";

const Home: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <Services />
      <Portfolio />
      <Blog />
      <Reservation />
      <Contact />
    </Layout>
  );
};

export default Home;
