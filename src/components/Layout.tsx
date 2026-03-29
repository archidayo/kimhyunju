import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Toaster } from "sonner";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <Toaster position="top-right" theme="dark" />
    </div>
  );
};

export default Layout;
