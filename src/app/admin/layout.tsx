import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Logs & JSON Export",
  description: "Trang quản trị nội bộ STIC Club — xem dữ liệu truy cập và xuất JSON/CSV.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
