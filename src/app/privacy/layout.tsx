import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stic.web.app";

export const metadata: Metadata = {
  title: "Chính sách Quyền riêng tư & Bảo vệ Dữ liệu",
  description:
    "Chính sách bảo vệ dữ liệu cá nhân, cookie, định vị và quyền của người truy cập tại CLB Khoa học Kỹ thuật STIC (tuân thủ Nghị định 13/2023/NĐ-CP).",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: `${siteUrl}/privacy`,
    siteName: "CLB KHKT STIC",
    title: "Chính sách Quyền riêng tư — CLB STIC",
    description:
      "Minh bạch dữ liệu thu thập, bên xử lý thứ ba, thời hạn lưu trữ và quyền chủ thể dữ liệu tại STIC Web.",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
