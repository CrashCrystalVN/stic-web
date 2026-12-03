"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cookie, Database, Globe, Lock, Mail, ShieldCheck, UserCheck } from "lucide-react";
import { useLang } from "@/context/LangContext";

export default function PrivacyPage() {
  const { lang } = useLang();
  const isVi = lang === "vi";

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("stic:open-cookie-banner"));
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isVi ? "Quay về trang chủ" : "Back to Home"}</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-3 w-fit">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{isVi ? "Nghị định 13/2023/NĐ-CP · Minh bạch dữ liệu" : "Decree 13/2023/ND-CP · Privacy Transparency"}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {isVi ? "Chính sách Quyền riêng tư & Bảo vệ Dữ liệu" : "Privacy & Data Protection Policy"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {isVi
            ? "Cập nhật gần nhất: 04/12/2026 · Áp dụng cho website CLB Khoa học Kỹ thuật STIC (stic.web.app và crashcrystalvn.github.io/stic-web)."
            : "Last updated: Dec 4, 2026 · Applies to STIC Science & Technology Club websites (stic.web.app and crashcrystalvn.github.io/stic-web)."}
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>{isVi ? "1. Đơn vị kiểm soát dữ liệu & Đối tượng học sinh THPT" : "1. Data Controller & Minor Protection"}</span>
          </h2>
          <p>
            {isVi
              ? "CLB Khoa học Kỹ thuật STIC (Đà Nẵng) chịu trách nhiệm kiểm soát dữ liệu được thu thập trên website này. Mọi yêu cầu về quyền riêng tư xin liên hệ email chính thức: clbstic@gmail.com."
              : "STIC Science & Technology Club (Da Nang) acts as the data controller for this website. For privacy requests, contact our official email: clbstic@gmail.com."}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isVi
              ? "Lưu ý dành cho học sinh dưới 16 tuổi: Trước khi nộp đơn tuyển thành viên hoặc bật quyền vị trí GPS, bạn cần thông báo và có sự đồng ý của cha, mẹ hoặc người giám hộ theo Điều 20 Nghị định 13/2023/NĐ-CP."
              : "Notice for students under 16: Before submitting a recruitment application or enabling browser GPS permission, please obtain consent from a parent or legal guardian in accordance with Article 20 of Vietnam Decree 13/2023/ND-CP."}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{isVi ? "2. Các nhóm dữ liệu có thể được thu thập" : "2. Categories of Data Collected"}</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>{isVi ? "Cookie & Lưu trữ thiết yếu:" : "Essential Storage:"}</strong>{" "}
              {isVi
                ? "Tùy chọn ngôn ngữ (VI/EN), chế độ sáng/tối và trạng thái đồng ý cookie."
                : "Language preference (VI/EN), dark/light theme, and your cookie consent choice."}
            </li>
            <li>
              <strong>{isVi ? "Hồ sơ ứng tuyển GEN 1.0 (/join):" : "Recruitment Form (/join):"}</strong>{" "}
              {isVi
                ? "Họ tên, lớp/trường, email, số điện thoại, liên kết Facebook, lý do tham gia, ý tưởng và mức độ cam kết — chỉ được lưu khi bạn chủ động bấm nộp đơn."
                : "Full name, grade/school, email, phone, Facebook link, motivation, project idea, and commitment — collected strictly upon voluntary submission."}
            </li>
            <li>
              <strong>{isVi ? "Nhật ký kỹ thuật & thống kê (chỉ khi bạn bấm Chấp nhận Cookie):" : "Technical Telemetry & Analytics (only after Accept Cookies):"}</strong>{" "}
              {isVi
                ? "Google Analytics 4 (Consent Mode), địa chỉ IP công khai, khu vực ước tính theo IP, thông số trình duyệt/thiết bị, và tọa độ/địa chỉ GPS chỉ khi bạn bấm Cho phép trên hộp thoại Vị trí của trình duyệt."
                : "Google Analytics 4 (Consent Mode), public IP, coarse IP region, browser/device metadata, and precise GPS coordinates/address strictly if you also approve the browser Location prompt."}
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{isVi ? "3. Bên xử lý thứ ba & Chuyển dữ liệu xuyên biên giới" : "3. Third-Party Processors & Cross-Border Transfers"}</span>
          </h2>
          <p>
            {isVi
              ? "Website sử dụng hạ tầng đám mây của Google Firebase (Cloud Firestore, Firebase Hosting, Google Analytics 4) và GitHub Pages. Khi bạn đồng ý thu thập telemetry, trình duyệt có thể gọi các API công khai (ipwho.is, ipapi.co, api64.ipify.org; và OpenStreetMap Nominatim / BigDataCloud nếu bạn bật GPS) để xác định vùng địa lý. Các dịch vụ này có thể xử lý dữ liệu trên máy chủ đặt ngoài lãnh thổ Việt Nam theo tiêu chuẩn bảo mật của từng nhà cung cấp."
              : "This site runs on Google Firebase (Cloud Firestore, Firebase Hosting, Google Analytics 4) and GitHub Pages. When telemetry consent is granted, your browser may query public geo APIs (ipwho.is, ipapi.co, api64.ipify.org; plus OpenStreetMap Nominatim / BigDataCloud if GPS is permitted). These services may process data outside Vietnam under their respective security standards."}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>{isVi ? "4. Bảo mật, Thời hạn lưu trữ & Quyền của bạn" : "4. Security, Retention & Your Rights"}</span>
          </h2>
          <p>
            {isVi
              ? "Toàn bộ dữ liệu ứng tuyển và nhật ký kỹ thuật trong Cloud Firestore được bảo vệ bởi Firestore Security Rules: không cho phép người dùng công khai đọc hoặc xóa; chỉ tài khoản Quản trị viên (Admin) đã xác thực email mới có quyền truy cập."
              : "All recruitment applications and technical logs in Cloud Firestore are protected by Firestore Security Rules: public read and delete are denied, and only verified Administrator accounts can access them."}
          </p>
          <p>
            {isVi
              ? "Bạn có quyền rút lại sự đồng ý bất cứ lúc nào (hệ thống sẽ tự động xóa bộ nhớ telemetry cục bộ khi bạn chọn 'Chỉ dùng thiết yếu'), cũng như quyền yêu cầu xem, chỉnh sửa hoặc xóa dữ liệu cá nhân bằng cách gửi email tới clbstic@gmail.com."
              : "You may withdraw consent at any time (choosing 'Essential Only' clears local telemetry storage), and request access, correction, or deletion of your personal data by emailing clbstic@gmail.com."}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5" />
              <span>{isVi ? "Mở Cài đặt Cookie" : "Open Cookie Settings"}</span>
            </button>
            <a
              href="mailto:clbstic@gmail.com?subject=STIC%20Privacy%20Request"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>clbstic@gmail.com</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
