import React, { useState } from "react";
import { motion } from "motion/react";
import { Calendar as CalendarIcon, Clock, User, Phone, CheckCircle2, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";

const Reservation: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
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
        setIsSubmitted(true);
        toast.success("상담 예약이 접수되었습니다. 곧 연락드리겠습니다!");
      } else {
        toast.error("전송 중 오류가 발생했습니다. 다시 시도해주세요.");
      }
    } catch (error) {
      toast.error("네트워크 오류가 발생했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="reservation" className="py-24 bg-purple-600/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 border border-purple-500/30 p-12 rounded-[40px] backdrop-blur-xl"
          >
            <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 text-white">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-bold mb-4">예약이 완료되었습니다!</h2>
            <p className="text-zinc-400 mb-8">
              입력하신 연락처로 담당자가 확인 후 안내 전화를 드릴 예정입니다.<br />
              상상력 점포를 찾아주셔서 감사합니다.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all"
            >
              새로운 예약하기
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-24 bg-purple-600/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">상담 예약하기</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            원하시는 날짜와 시간을 선택하여 전문가와 직접 상담을 예약하세요.<br />
            당신의 상상을 현실로 만드는 첫 걸음입니다.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[40px] overflow-hidden shadow-2xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Side: Info */}
            <div className="p-8 md:p-12 space-y-8 border-b md:border-b-0 md:border-r border-white/10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <User size={14} /> 성함
                  </label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all"
                    placeholder="예약자 성함"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <Phone size={14} /> 연락처
                  </label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all"
                    placeholder="010-0000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <Mail size={14} /> 이메일
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all"
                    placeholder="example@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    상담 희망 분야
                  </label>
                  <select 
                    name="category"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all appearance-none"
                  >
                    <option className="bg-zinc-900">로고 디자인</option>
                    <option className="bg-zinc-900">홈페이지 제작</option>
                    <option className="bg-zinc-900">브랜딩 컨설팅</option>
                    <option className="bg-zinc-900">기타 문의</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Right Side: Date & Time */}
            <div className="p-8 md:p-12 space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <CalendarIcon size={14} /> 예약 날짜
                  </label>
                  <input
                    required
                    name="date"
                    type="date"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <Clock size={14} /> 예약 시간
                  </label>
                  <select 
                    name="time"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-all appearance-none"
                  >
                    <option className="bg-zinc-900">오전 10:00</option>
                    <option className="bg-zinc-900">오전 11:00</option>
                    <option className="bg-zinc-900">오후 01:00</option>
                    <option className="bg-zinc-900">오후 02:00</option>
                    <option className="bg-zinc-900">오후 03:00</option>
                    <option className="bg-zinc-900">오후 04:00</option>
                    <option className="bg-zinc-900">오후 05:00</option>
                  </select>
                </div>
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-xl transition-all shadow-lg shadow-purple-600/20 mt-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>처리 중... <Loader2 size={18} className="animate-spin" /></>
                  ) : (
                    <>예약 신청하기</>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
