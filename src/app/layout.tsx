import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/hooks/useAppState";
import AppLayout from "@/components/layout/AppLayout";

export const metadata: Metadata = {
  title: "Household Insight - 家計簿アプリ",
  description:
    "日々の収支記録を振り返り・改善につなげる家計簿Webアプリ。月次管理・予算管理・視覚的分析で家計を見える化。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased min-h-screen">
        <AppProvider>
          <AppLayout>{children}</AppLayout>
        </AppProvider>
      </body>
    </html>
  );
}
