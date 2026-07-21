import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROTECH | 프리미엄 공산품 & 표준 전문 부품 브랜드",
  description: "고품질 공산품, 정밀 부품, 산업 및 생활 공산품 전문 카탈로그 & 견적 시스템. 표준 규격 품질 보증 및 대량 주문 B2B/B2C 솔루션.",
  keywords: "공산품, 표준부품, 공구, 산업용품, 전자부품, 공산품카탈로그, 견적문의, PROTECH",
  openGraph: {
    title: "PROTECH | 프리미엄 공산품 & 전문 부품 브랜드",
    description: "고품질 공산품, 정밀 부품, 산업 및 생활 공산품 전문 카탈로그 & 견적 솔루션",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}

