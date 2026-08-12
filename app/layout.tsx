import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "小易项目库｜32 个公开项目总入口",
  description: "集中浏览小易的硬件、AI 智能体、教育工具、自动化与内容创作项目。",
  openGraph: {
    title: "小易项目库｜把每一次探索，沉淀成项目",
    description: "32 个公开项目，一处查阅。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "小易项目库，32 个公开项目一处查阅" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "小易项目库｜32 个公开项目总入口",
    description: "硬件、AI 智能体、教育工具、自动化与内容创作项目。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
