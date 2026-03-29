import React, { useState } from "react";
import { useSite } from "../context/SiteContext";
import Layout from "../components/Layout";
import { toast } from "sonner";
import { Save, RefreshCcw, Palette, FileText, LayoutDashboard, Plus, Trash2, Settings } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const Admin: React.FC = () => {
  const { state, updateTheme, updateContent, resetToDefault } = useSite();
  const [activeTab, setActiveTab] = useState<"theme" | "content" | "posts">("theme");

  const handleSave = () => {
    toast.success("설정이 성공적으로 저장되었습니다.");
  };

  const handleReset = () => {
    if (window.confirm("모든 설정을 초기 상태로 되돌리시겠습니까?")) {
      resetToDefault();
      toast.info("설정이 초기화되었습니다.");
    }
  };

  return (
    <Layout>
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">관리자 대시보드</h1>
            <p className="text-zinc-400">웹사이트의 모든 요소를 실시간으로 관리하고 수정하세요.</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center gap-2 transition-all"
            >
              <RefreshCcw size={18} /> 초기화
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl flex items-center gap-2 transition-all"
            >
              <Save size={18} /> 저장하기
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: "theme", label: "테마 및 디자인", icon: Palette },
              { id: "content", label: "콘텐츠 관리", icon: LayoutDashboard },
              { id: "posts", label: "블로그/CMS", icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-medium",
                  activeTab === tab.id
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                    : "bg-white/5 hover:bg-white/10 text-zinc-400"
                )}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12">
            {activeTab === "theme" && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold mb-6">디자인 설정</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">포인트 컬러 (Primary)</label>
                    <div className="flex gap-4 items-center">
                      <input
                        type="color"
                        value={state.theme.primaryColor}
                        onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                        className="w-12 h-12 rounded-lg cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={state.theme.primaryColor}
                        onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                        className="flex-grow bg-black/30 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">배경색 (Background)</label>
                    <div className="flex gap-4 items-center">
                      <input
                        type="color"
                        value={state.theme.backgroundColor}
                        onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                        className="w-12 h-12 rounded-lg cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={state.theme.backgroundColor}
                        onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                        className="flex-grow bg-black/30 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "content" && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold mb-6">메인 콘텐츠 수정</h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">히어로 타이틀</label>
                    <input
                      type="text"
                      value={state.content.heroTitle}
                      onChange={(e) => updateContent({ heroTitle: e.target.value })}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">히어로 서브타이틀</label>
                    <textarea
                      rows={3}
                      value={state.content.heroSubtitle}
                      onChange={(e) => updateContent({ heroSubtitle: e.target.value })}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">이메일</label>
                      <input
                        type="email"
                        value={state.content.contactEmail}
                        onChange={(e) => updateContent({ contactEmail: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-400 block uppercase tracking-widest">연락처</label>
                      <input
                        type="text"
                        value={state.content.contactPhone}
                        onChange={(e) => updateContent({ contactPhone: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "posts" && (
              <div className="space-y-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">블로그 게시글 관리</h2>
                  <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2 text-sm font-bold">
                    <Plus size={16} /> 새 글 작성
                  </button>
                </div>

                <div className="space-y-4">
                  {state.content.posts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between p-4 bg-black/30 border border-white/10 rounded-2xl group">
                      <div className="flex items-center gap-4">
                        <img src={post.imageUrl} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <div>
                          <h3 className="font-bold">{post.title}</h3>
                          <p className="text-xs text-zinc-500">{post.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white">
                          <Settings size={16} />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Admin;
