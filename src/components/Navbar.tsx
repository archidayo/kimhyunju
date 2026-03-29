import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useSite } from "../context/SiteContext";
import { cn } from "../lib/utils";

const Navbar: React.FC = () => {
  const { state } = useSite();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "홈", path: "/" },
    { name: "서비스", path: "/#services" },
    { name: "포트폴리오", path: "/#portfolio" },
    { name: "예약하기", path: "/#reservation" },
    { name: "블로그", path: "/#blog" },
    { name: "문의하기", path: "/#contact" },
  ];

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg rotate-12 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-purple-500/20">S</div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
          </div>
          <span className="ml-2">상상력 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">점포</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-sm font-medium hover:text-purple-400 transition-colors opacity-80 hover:opacity-100"
            >
              {link.name}
            </a>
          ))}
          <Link
            to="/admin"
            className={cn(
              "p-2 rounded-full transition-all",
              isAdmin ? "bg-purple-600 text-white" : "bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
            )}
            title="관리자 대시보드"
          >
            <Settings size={18} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-zinc-900 border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-purple-400"
              >
                {link.name}
              </a>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-lg font-medium text-purple-400"
            >
              <Settings size={18} /> 관리자 설정
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
