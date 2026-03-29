import React from "react";
import { motion } from "motion/react";
import { useSite } from "../context/SiteContext";
import { ExternalLink } from "lucide-react";

const Portfolio: React.FC = () => {
  const { state } = useSite();
  const { content } = state;

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">포트폴리오</h2>
            <p className="text-zinc-400">진토부동산이 완성한 프리미엄 프로젝트들입니다.</p>
          </div>
          <button className="text-purple-400 font-bold flex items-center gap-2 hover:text-purple-300 transition-colors">
            전체 보기 <ExternalLink size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.portfolio.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-zinc-900"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-2">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
