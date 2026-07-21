"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Cpu,
  Wrench,
  Package,
  Layers,
  FileCheck,
  Download,
  Search,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  PhoneCall
} from "lucide-react";

// 공산품 데이터 샘플
const featuredProducts = [
  {
    id: "PT-M1001",
    name: "고정밀 스테인리스 볼트 & 베어링 세트 M10",
    category: "정밀 기계부품",
    spec: "SUS304 / ISO 9001 / 내열성 800°C",
    price: "규격별 문의",
    badge: "HOT",
    desc: "고부구조 및 공업용 장비에 최적화된 정밀 가공 SUS304 스틸 베어링 세트",
    tag: "ISO 인증"
  },
  {
    id: "PT-E2040",
    name: "산업용 스마트 센서 제어 모듈 v4",
    category: "산업용 전자",
    spec: "DC 12V-24V / IP67 방수 / Modbus 지원",
    price: "128,000원~",
    badge: "BEST",
    desc: "실시간 습도/온도/진동 감지 모듈. 자동화 설비 연동 최적화",
    tag: "KC 안전인증"
  },
  {
    id: "PT-T3005",
    name: "디지털 초정밀 버니어 캘리퍼스 200mm",
    category: "규격 측정공구",
    spec: "오차범위 ±0.01mm / LCD 디지털",
    price: "85,000원",
    badge: "NEW",
    desc: "합금 스테인리스 정밀 신축 소재. 공장 품질 검수 필수 공구",
    tag: "정밀검교정"
  },
  {
    id: "PT-C4012",
    name: "고내구성 강화 폴리머 산업용 수납 케이스",
    category: "유통/생활 공산품",
    spec: "충격흡수 IP65 / 45L / 하중 150kg",
    price: "49,000원",
    badge: "인기",
    desc: "가벼우면서도 높은 하중을 견디는 다목적 표준 공산품 박스",
    tag: "대량할인"
  }
];

const categories = [
  {
    icon: <Layers className="w-6 h-6 text-blue-500" />,
    name: "정밀 기계 & 금속 부품",
    desc: "볼트, 가공 부품, 샤프트, 패킹, 특수 베어링",
    count: "1,200+ 품목",
    catQuery: "machinery"
  },
  {
    icon: <Cpu className="w-6 h-6 text-cyan-500" />,
    name: "산업용 전자 & 모듈",
    desc: "센서, 스위치, 제어 보드, 전원 공급 디바이스",
    count: "950+ 품목",
    catQuery: "electronics"
  },
  {
    icon: <Wrench className="w-6 h-6 text-indigo-500" />,
    name: "표준 측정 & 작업 공구",
    desc: "디지털 캘리퍼스, 토크 렌치, 수작업 세트",
    count: "800+ 품목",
    catQuery: "tools"
  },
  {
    icon: <Package className="w-6 h-6 text-emerald-500" />,
    name: "고성능 유통 & 생활 공산품",
    desc: "안전 용품, 산업 케이스, 표준 포장자재",
    count: "1,500+ 품목",
    catQuery: "consumer"
  }
];

const stats = [
  { value: "5,000+", label: "표준 공산품 데이터베이스" },
  { value: "99.9%", label: "품질 검수 합격률 (ISO)" },
  { value: "24h", label: "견적 회신 & 신속 배송" },
  { value: "1,200+", label: "주요 파트너 & 납품 기업" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 pt-20">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-slate-950 text-white py-24 lg:py-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Hero Left Content */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="lg:col-span-7 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles size={14} /> 프리미엄 공산품 & 전문 부품 카탈로그
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                  표준 규격과 정밀함,<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600">
                    완벽한 공산품 솔루션
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
                  PROTECH은 엄격한 ISO 품질 검수를 통과한 5,000여 종의 공산품 및 정밀 부품을 최적의 조건으로 제공합니다. B2B 대량 납품 및 커스텀 견적을 신속하게 확인하세요.
                </p>

                {/* Hero CTA buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all text-decoration-none text-sm"
                  >
                    <span>공산품 카탈로그 탐색</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    href="/inquiry"
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold px-6 py-3.5 rounded-xl transition-all text-decoration-none text-sm"
                  >
                    <FileCheck size={16} className="text-blue-400" />
                    <span>B2B 맞춤 견적 신청</span>
                  </Link>
                </div>

                {/* Feature tags */}
                <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-slate-400 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                    <span>ISO 9001 품질 보증</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                    <span>24시간 신속 견적</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                    <span>도면 / PDF 명세서</span>
                  </div>
                </div>
              </motion.div>

              {/* Hero Right Visual Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/90 border border-slate-700/70 p-6 shadow-2xl backdrop-blur-xl">
                  {/* Card Badge Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-700/60">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      실시간 대량 견적 요청 현황
                    </span>
                    <span className="text-[11px] text-blue-400 font-mono">LIVE CONNECT</span>
                  </div>

                  {/* Sample Live Spec Display Card */}
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">SUS304 M10 볼트 & 너트 5,000 set</div>
                        <div className="text-[11px] text-slate-400">인천 남동공단 제조기업 · 견적승인 완료</div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-1 rounded">발송완료</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">디지털 버니어 캘리퍼스 50ea</div>
                        <div className="text-[11px] text-slate-400">창원 정밀기계 납품 · 신속 검수</div>
                      </div>
                      <span className="text-xs font-semibold text-blue-400 bg-blue-950/80 border border-blue-800 px-2 py-1 rounded">검토중</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">산업용 고강도 케이스 45L 200ea</div>
                        <div className="text-[11px] text-slate-400">물류 솔루션 기업 · 대량 단가 적용</div>
                      </div>
                      <span className="text-xs font-semibold text-amber-400 bg-amber-950/80 border border-amber-800 px-2 py-1 rounded">견적발송</span>
                    </div>
                  </div>

                  {/* Quick Catalog Search Box */}
                  <div className="mt-5 pt-4 border-t border-slate-700/60">
                    <Link
                      href="/products"
                      className="w-full flex items-center justify-between px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold text-decoration-none transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Search size={14} />
                        원하는 공산품 품번/규격 검색하기
                      </span>
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="bg-slate-900 border-y border-slate-800 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIAL CATEGORIES SECTION */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2 block">
                  CATEGORIES
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                  공산품 대표 분야별 카탈로그
                </h2>
              </div>
              <p className="text-sm text-slate-600 mt-2 md:mt-0 max-w-md">
                산업 현장과 실생활에 필수적인 고품질 표준 공산품 라인업을 규격별로 정리하였습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, idx) => (
                <Link
                  key={idx}
                  href={`/products?cat=${cat.catQuery}`}
                  className="group p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-500 hover:shadow-xl transition-all text-decoration-none flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-200 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 text-xs font-semibold">
                    <span className="text-slate-500">{cat.count}</span>
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      보기 <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS SHOWCASE */}
        <section className="py-20 bg-slate-100/70 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2 block">
                  RECOMMENDED PRODUCTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                  인기 공산품 & 전문 부품
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 mt-4 md:mt-0 text-decoration-none"
              >
                <span>전체 공산품 리스트 보기</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top tags & badges */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                        {product.id}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-200">
                        {product.tag}
                      </span>
                    </div>

                    {/* Image placeholder / Product icon box */}
                    <div className="w-full h-40 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center mb-4 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/5 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Package className="w-16 h-16 text-slate-400 group-hover:scale-110 transition-transform" />
                    </div>

                    <div className="text-[11px] font-semibold text-blue-600 mb-1">
                      {product.category}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-2 leading-snug mb-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                      {product.desc}
                    </p>

                    {/* Spec badge */}
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-700 mb-4">
                      {product.spec}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block">기준 단가</span>
                      <span className="text-sm font-extrabold text-slate-900">{product.price}</span>
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors text-decoration-none"
                    >
                      상세 스펙
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUALITY & B2B TRUST SECTION */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  RELIABILITY & QUALITY
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  왜 PROTECH 공산품을 선택해야 할까요?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  산업현장 및 일반 유통 시장에 필요한 공산품은 정밀한 스펙 준수와 신뢰성이 생명입니다. PROTECH은 수검 절차와 데이터 시트 제공으로 구매 결정에 확신을 드립니다.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <ShieldCheck className="w-8 h-8 text-blue-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">ISO 9001 / KC 안전 인증 표준</h4>
                      <p className="text-xs text-slate-300">
                        모든 취급 공산품은 국내외 기술 표준 규격을 준수하며 성적서 발급이 가능합니다.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <Download className="w-8 h-8 text-cyan-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">2D/3D CAD 도면 및 PDF 사양서 제공</h4>
                      <p className="text-xs text-slate-300">
                        설계 및 구매 담당자를 위해 제품별 상세 명세서와 도면 데이터를 즉시 다운로드할 수 있습니다.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <Truck className="w-8 h-8 text-indigo-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">B2B 맞춤 결제 및 안전 배송</h4>
                      <p className="text-xs text-slate-300">
                        대량 납품 세금계산서 발급, 후불 결제 파트너쉽 및 정시 도착 보장 배송.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inquiry Highlight Box */}
              <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900 border border-blue-500/30 text-center space-y-6 shadow-2xl relative">
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-400/40 flex items-center justify-center mx-auto text-blue-400">
                  <PhoneCall size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">대량 구매 & 커스텀 사양 문의</h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                    찾으시는 공산품 품번이나 특수 규격이 카탈로그에 없더라도 문의 남겨주시면 24시간 이내 최적 단가와 납기를 안내해 드립니다.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/inquiry"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all text-decoration-none text-sm"
                  >
                    <span>B2B 간편 견적 요청하기</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>

                <div className="text-[11px] text-slate-400 font-medium">
                  직접 상담 전화: <span className="text-white font-bold">02-1588-0000</span> (평일 09:00~18:00)
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
