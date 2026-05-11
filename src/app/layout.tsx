import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "一序 | 企业定制化软件开发",
  description:
    "一序专注企业定制化系统、业务流程数字化、数据看板与自动化工具开发。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
