import React from "react";
import { motion } from "motion/react";
import { useSite } from "../context/SiteContext";
import { Calendar, ArrowRight } from "lucide-react";

const Blog: React.FC = () => {
  const { state } = useSite();
  const { content } = state;

  return (
    <section id="blog" className="py-24 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">부동산 인사이트</h2>
          <p className="text-zinc-400">부동산 트렌드와 투자 전략에 대한 진토부동산의 생각입니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {content.posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-8 group"
            >
              <div className="w-full md:w-1/2 overflow-hidden rounded-2xl">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-zinc-500 text-sm mb-4">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-zinc-400 mb-6 line-clamp-2">{post.excerpt}</p>
                <button className="flex items-center gap-2 text-purple-400 font-bold hover:gap-3 transition-all">
                  더 읽어보기 <ArrowRight size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
