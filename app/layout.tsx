import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "你的灵魂属于哪座城市？",
  description: "回答30个问题，找到世界上最适合你的第二人生。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
