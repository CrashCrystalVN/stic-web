import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";

const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((mod) => mod.AboutSection)
);
const StatsSection = dynamic(() =>
  import("@/components/sections/StatsSection").then((mod) => mod.StatsSection)
);
const TeamsSection = dynamic(() =>
  import("@/components/sections/TeamsSection").then((mod) => mod.TeamsSection)
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((mod) => mod.ProjectsSection)
);
const EventsSection = dynamic(() =>
  import("@/components/sections/EventsSection").then((mod) => mod.EventsSection)
);

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Trang chủ (Hero) - Static import for instant LCP */}
      <HeroSection />

      {/* 2. Về CLB STIC */}
      <AboutSection />

      {/* 3. Điểm nhấn thực tế */}
      <StatsSection />

      {/* 4. 7 Mảng hoạt động */}
      <TeamsSection />

      {/* 5. Dự án GEN 1.0 (Giai đoạn ươm mầm) */}
      <ProjectsSection />

      {/* 6. Sự kiện tuyển quân & Đăng ký Google Form */}
      <EventsSection />
    </div>
  );
}
