import React, { useState } from "react";
import { useSite } from "../context/SiteContext";
import { Mail, Phone, Instagram, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Contact: React.FC = () => {
  const { state } = useSite();
  const { content } = state;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/xnjopjjp", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast.success("문의가 성공적으로 전달되었습니다!");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error("전송 중 오류가 발생했습니다. 다시 시도해주세요.");
      }
    } catch (error) {
      toast.error("네트워크 오류가 발생했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">함께 프로젝트를<br />시작해볼까요?</h2>
            <p className="text-zinc-400 mb-12 text-lg">
              당신의 비즈니스에 날개를 달아줄 디자인 솔루션을 제안합니다.
              궁금한 점이 있다면 언제든 편하게 문의주세요.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-purple-500">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Email</p>
                  <p className="text-lg">{content.contactEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-purple-500">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Phone</p>
                  <p className="text-lg">{content.contactPhone}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {content.socialLinks.instagram && (
                <a href={content.socialLinks.instagram} className="w-10 h-10 bg-white/5 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all">
                  <Instagram size={20} />
                </a>
              )}
              {content.socialLinks.blog && (
                <a href={content.socialLinks.blog} className="px-4 h-10 bg-white/5 hover:bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold transition-all">
                  BLOG
                </a>
              )}
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-12 rounded-[40px] border border-white/10">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">이름</label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all"
                    placeholder="성함을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">이메일</label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all"
                    placeholder="example@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">내용</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all resize-none"
                  placeholder="문의하실 내용을 입력해주세요..."
                />
              </div>
              <button 
                disabled={isSubmitting}
                type="submit"
                className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>전송 중... <Loader2 size={18} className="animate-spin" /></>
                ) : (
                  <>문의 보내기 <Send size={18} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
