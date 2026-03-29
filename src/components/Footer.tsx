import React from "react";
import { useSite } from "../context/SiteContext";

const Footer: React.FC = () => {
  const { state } = useSite();
  const { content } = state;

  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-xl font-bold mb-2 tracking-tight">상상력 점포</div>
          <p className="text-zinc-500 text-sm">© 2026 Imagination Store. Where dreams become design.</p>
        </div>

        <div className="flex gap-8 text-sm text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">이용약관</a>
          <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
          <a href="#contact" className="hover:text-white transition-colors">문의하기</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
