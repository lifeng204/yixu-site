import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "一序 | 李峰的企业软件产品化服务",
  description:
    "一序提供企业业务系统、研发交付平台、证书资产巡检、教育咨询后台与物联网数据平台的产品设计和全栈开发服务。",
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
