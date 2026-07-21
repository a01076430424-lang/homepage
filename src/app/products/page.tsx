"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, Package, FileText } from "lucide-react";

// 공산품 전문 데이터셋 (다양한 규격 및 공통 표준 데이터)
const allProducts = [
  {
    id: "PT-M1001",
    name: "고정밀 스테인리스 볼트 & 베어링 세트 M10",
    category: "machinery",
    categoryName: "정밀 기계 & 금속 부품",
    spec: "SUS304 / ISO 9001 / 내열성 800°C",
    material: "SUS304 Stainless",
    price: "규격별 수량 단가 문의",
    badge: "BEST",
    desc: "고부하 구조 및 산업용 장비에 최적화된 정밀 가공 SUS304 스틸 베어링 세트. 완벽한 표준 치수 정밀도 보장.",
    cert: "ISO 9001"
  },
  {
    id: "PT-M1002",
    name: "고인장 강도 특수 체결용 헥사 볼트 M12x50",
    category: "machinery",
    categoryName: "정밀 기계 & 금속 부품",
    spec: "Grade 12.9 Steel / 아연도금",
    material: "High Tensile Carbon Steel",
    price: "450원 / ea",
    badge: "HOT",
    desc: "12.9등급 고탄소강 기계 체결용 고강도 볼트. 방진 링 와셔 세트 포함.",
    cert: "KS B 1002"
  },
  {
    id: "PT-E2040",
    name: "산업용 스마트 센서 제어 모듈 v4",
    category: "electronics",
    categoryName: "산업용 전자 & 모듈",
    spec: "DC 12V-24V / IP67 방수 / Modbus 지원",
    material: "PCB & Aluminum Shell",
    price: "128,000원",
    badge: "BEST",
    desc: "실시간 습도/온도/진동 감지 센서 제어 모듈. 스마트 팩토리 자동화 설비 연동 최적화.",
    cert: "KC 안전인증"
  },
  {
    id: "PT-E2045",
    name: "산업용 고효율 SMPS 스위칭 전원공급장치 24V 10A",
    category: "electronics",
    categoryName: "산업용 전자 & 모듈",
    spec: "Input 100-240V / Output 24V 240W",
    material: "Metal Chassis",
    price: "42,000원",
    badge: "POPULAR",
    desc: "안정적인 DC 전원 공급을 보장하는 과전류/과전압 보호 시스템 탑재 전원 장치.",
    cert: "CE / KC"
  },
  {
    id: "PT-T3005",
    name: "디지털 초정밀 버니어 캘리퍼스 200mm",
    category: "tools",
    categoryName: "표준 측정 & 작업 공구",
    spec: "오차범위 ±0.01mm / LCD 디지털 / IP54",
    material: "Hardened Stainless Steel",
    price: "85,000원",
    badge: "NEW",
    desc: "합금 스테인리스 정밀 신축 소재. 공장 품질 검수 및 정밀 측정을 위한 필수 디지털 공구.",
    cert: "정밀검교정 필"
  },
  {
    id: "PT-T3010",
    name: "전문가용 토크 렌치 세트 (10-150 N.m)",
    category: "tools",
    categoryName: "표준 측정 & 작업 공구",
    spec: "1/2인치 소켓 / 래칫 헤드 타입",
    material: "Chrome Vanadium Steel",
    price: "115,000원",
    badge: "RECOMMEND",
    desc: "설정 토크 도달 시 프리셋 클릭 신호 발생. 자동차 및 기계 조립 전용 정밀 공구.",
    cert: "DIN ISO 6789"
  },
  {
    id: "PT-C4012",
    name: "고내구성 강화 폴리머 산업용 수납 케이스 45L",
    category: "consumer",
    categoryName: "고성능 유통 & 생활 공산품",
    spec: "충격흡수 IP65 / 45L / 하중 150kg",
    material: "Polypropylene (PP)",
    price: "49,000원",
    badge: "HOT",
    desc: "가벼우면서도 높은 내하중을 견디는 다목적 표준 공산품 수납 박스. 방수 방진 적용.",
    cert: "RoHS 충족"
  },
  {
    id: "PT-C4020",
    name: "산업용 안티슬립 고강도 작업 장갑 (10켤레 팩)",
    category: "consumer",
    categoryName: "고성능 유통 & 생활 공산품",
    spec: "NBR 코팅 / 내마모 4등급 / 통기성 Mesh",
    material: "NBR & Nylon",
    price: "18,000원",
    badge: "BEST",
    desc: "기름 및 수분에 강한 NBR 코팅으로 우수한 그립감과 손 보호 성능을 제공하는 산업용 장갑.",
    cert: "EN388 인증"
  }
];

const categoryOptions = [
  { key: "all", label: "전체 공산품" },
  { key: "machinery", label: "정밀 기계부품" },
  { key: "electronics", label: "산업용 전자" },
  { key: "tools", label: "측정 & 작업공구" },
  { key: "consumer", label: "유통 & 생활공산품" }
];

export default function ProductsPage() {
  const [selectedCat, setSelectedCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchCat = selectedCat === "all" || product.category === selectedCat;
      const matchSearch =
        searchQuery.trim() === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.spec.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCat, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 pt-20">
        {/* HEADER SECTION */}
        <section className="bg-slate-950 text-white py-14 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                <Package size={14} /> Standard Manufactured Goods Catalog
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                PROTECH 표준 공산품 카탈로그
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                엄격한 품질 가이드라인과 기술 규격을 충족하는 5,000여 표준 공산품 및 정밀 부품 목록입니다. 품번 또는 규격으로 간편하게 검색하실 수 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* SEARCH & FILTER BAR */}
        <section className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCat(cat.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCat === cat.key
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Keyword Input */}
              <div className="relative w-full md:w-80">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="품번(PT-M1001), 제품명, 재질 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                  >
                    초기화
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT LIST GRID */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold text-slate-500">
                총 <strong className="text-blue-600 font-extrabold">{filteredProducts.length}</strong>개의 공산품 검색됨
              </span>
              <div className="text-xs text-slate-400">
                표준 단위: 개(ea) / 세트(set) / 팩(pack)
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center my-8">
                <Package size={48} className="mx-auto text-slate-300 mb-4" />
                <h3 className="text-base font-bold text-slate-800 mb-1">검색 결과가 없습니다</h3>
                <p className="text-xs text-slate-500 mb-6">검색어나 선택하신 카테고리를 변경해 보세요.</p>
                <button
                  onClick={() => { setSelectedCat("all"); setSearchQuery(""); }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold"
                >
                  전체 목록으로 돌아가기
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Top info badges */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                            {product.id}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-200">
                            {product.cert}
                          </span>
                        </div>

                        {/* Product visual box */}
                        <div className="w-full h-44 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center mb-4 relative overflow-hidden group">
                          <div className="absolute top-2 left-2 z-10">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-900/80 text-white">
                              {product.badge}
                            </span>
                          </div>
                          <Package className="w-16 h-16 text-slate-400 group-hover:scale-110 transition-transform" />
                        </div>

                        <div className="text-[11px] font-semibold text-blue-600 mb-1">
                          {product.categoryName}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 line-clamp-2 leading-snug mb-2">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                          {product.desc}
                        </p>

                        {/* Specification Box */}
                        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1 mb-4">
                          <div className="text-[11px] font-mono text-slate-700">
                            <strong className="text-slate-900">규격:</strong> {product.spec}
                          </div>
                          <div className="text-[11px] font-mono text-slate-600">
                            <strong className="text-slate-900">재질:</strong> {product.material}
                          </div>
                        </div>
                      </div>

                      {/* Footer actions */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block">단가 / 견적</span>
                          <span className="text-sm font-extrabold text-slate-900">{product.price}</span>
                        </div>

                        <div className="flex gap-1.5">
                          <Link
                            href="/inquiry"
                            className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors text-decoration-none"
                            title="B2B 견적담기"
                          >
                            <FileText size={15} />
                          </Link>
                          <Link
                            href={`/products/${product.id}`}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors text-decoration-none"
                          >
                            상세보기
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
