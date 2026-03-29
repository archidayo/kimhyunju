import { AppState } from "./types";

export const INITIAL_STATE: AppState = {
  theme: {
    primaryColor: "#D8B4FE", // Purple 300
    accentColor: "#F472B6", // Pink 400
    backgroundColor: "#030014", // Deep Space Black
    textColor: "#F8FAFC",
    fontFamily: "'Inter', sans-serif",
  },
  content: {
    heroTitle: "상상이 현실이 되는 마법 같은 공간",
    heroSubtitle: "우리는 당신의 추상적인 아이디어를 구체적인 시각 언어로 번역합니다. 상상력 점포에서 당신의 꿈을 쇼핑하세요.",
    aboutTitle: "상상력을 파는 상점",
    aboutContent: "단순한 디자인 에이전시를 넘어, 우리는 창의적인 영감을 판매하고 구현합니다. 모든 프로젝트는 하나의 예술 작품처럼 정성스럽게 큐레이션됩니다.",
    services: [
      {
        id: "1",
        title: "꿈의 시각화 (Logo)",
        description: "당신의 머릿속에만 존재하던 이미지를 세상에 하나뿐인 브랜드 아이덴티티로 탄생시킵니다.",
        icon: "Sparkles",
      },
      {
        id: "2",
        title: "디지털 유토피아 (Web)",
        description: "사용자가 머물고 싶은 환상적인 디지털 공간을 최신 기술과 감각적인 디자인으로 구축합니다.",
        icon: "Zap",
      },
      {
        id: "3",
        title: "영감의 큐레이션 (Branding)",
        description: "브랜드가 나아가야 할 방향을 함께 고민하고, 지속 가능한 창의적 에너지를 불어넣습니다.",
        icon: "Compass",
      },
    ],
    portfolio: [
      {
        id: "1",
        title: "Neon Dreams Identity",
        category: "Creative Direction",
        imageUrl: "https://picsum.photos/seed/neon/800/600",
      },
      {
        id: "2",
        title: "Ethereal Web Experience",
        category: "Web Design",
        imageUrl: "https://picsum.photos/seed/ethereal/800/600",
      },
      {
        id: "3",
        title: "Abstract Art Collection",
        category: "Branding",
        imageUrl: "https://picsum.photos/seed/abstract/800/600",
      },
    ],
    posts: [
      {
        id: "1",
        title: "창의성은 어디에서 오는가?",
        excerpt: "일상의 지루함 속에서 반짝이는 아이디어를 발견하는 상상력 점포만의 노하우.",
        content: "상상력은 근육과 같습니다. 매일 조금씩 훈련하고 새로운 자극을 주어야 하죠...",
        date: "2026-03-28",
        imageUrl: "https://picsum.photos/seed/creative/800/400",
      },
      {
        id: "2",
        title: "미래를 디자인하는 방법",
        excerpt: "기술과 예술이 만나는 지점에서 탄생하는 새로운 시각적 패러다임.",
        content: "우리는 이제 단순한 미학을 넘어 기능과 감성이 공존하는 미래를 설계해야 합니다...",
        date: "2026-03-22",
        imageUrl: "https://picsum.photos/seed/future/800/400",
      },
    ],
    contactEmail: "hello@imagination-store.com",
    contactPhone: "010-0000-0000",
    socialLinks: {
      instagram: "https://instagram.com",
      blog: "https://blog.naver.com",
    },
  },
};
