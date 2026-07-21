"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  Download,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Package,
  Layers,
  Send,
  X
} from "lucide-react";

// 공산품 DB (ID 매핑)
const productsDatabase: Record<string, {
  id: string;
  name: string;
  categoryName: string;
  specSummary: string;
  material: string;
  price: string;
  cert: string;
  desc: string;
  features: string[];
  specsTable: { label: string; value: string }[];
  cadFileName: string;
}> = {
  "PT-M1001": {
    id: "PT-M1001",
    name: "고정밀 스테인리스 볼트 & 베어링 세트 M10",
    categoryName: "정밀 기계 & 금속 부품",
    specSummary: "SUS304 / ISO 9001 / 내열성 800°C",
    material: "SUS304 Stainless Steel",
    price: "수량별 개별 견적",
    cert: "ISO 9001:2015",
    desc: "고부하 공업용 자동화 장비 및 정밀 축 기계 조립에 최적화된 고강도 볼트 및 베어링 조합 세트입니다.",
    features: [
      "SUS304 특수 스틸 재질로 뛰어난 내식성 및 방청 성능",
      "ISO 9001 국제 품질 표준 규격 100% 충족",
      "작동 온도 범위: -40°C ~ 800°C 고온 버팀 성능",
      "공장 조립 전 전수 마이크로 오차 검수 완결"
    ],
    specsTable: [
      { label: "품번 (SKU)", value: "PT-M1001" },
      { label: "표준 나사산 규격", value: "Metric M10 x 1.5 pitch" },
      { label: "재질 및 표면처리", value: "SUS304 Stainless / Passivated" },
      { label: "인장 강도", value: "700 N/mm² 이상" },
      { label: "허용 치수 오차", value: "±0.005 mm" },
      { label: "품질 안전 인증", value: "ISO 9001 / KS B 1002" }
    ],
    cadFileName: "PT-M1001_CAD_2D_3D_Drawing.zip"
  },
  "PT-E2040": {
    id: "PT-E2040",
    name: "산업용 스마트 센서 제어 모듈 v4",
    categoryName: "산업용 전자 & 모듈",
    specSummary: "DC 12V-24V / IP67 방수 / Modbus 지원",
    material: "PCB / Aluminum Metal Shell",
    price: "128,000원",
    cert: "KC 안전인증",
    desc: "스마트 팩토리 자동화 설비 제어용 멀티 센서 모듈. 온도, 습도, 진동 감지 및 RS485 Modbus 연동 가능.",
    features: [
      "IP67 방진/방수 밀폐형 알루미늄 하우징 적용",
      "DC 12V ~ 24V 광범위 입력 전원 지원",
      "Modbus RTU 프로토콜 지원으로 기존 PLC 시스템과 즉시 연동",
      "역전압 및 과전류 3중 보호 회로 설계"
    ],
    specsTable: [
      { label: "품번 (SKU)", value: "PT-E2040" },
      { label: "입력 전압", value: "DC 12V - 24V (±10%)" },
      { label: "통신 인터페이스", value: "RS485 (Modbus RTU)" },
      { label: "보호 등급", value: "IP67 (Dust & Waterproof)" },
      { label: "작동 환경", value: "-20°C ~ 70°C / RH 95% 이하" },
      { label: "안전 인증", value: "KC / CE Certified" }
    ],
    cadFileName: "PT-E2040_Datasheet_Schematics.pdf"
  }
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;
  const product = productsDatabase[productId] || productsDatabase["PT-M1001"];

  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(100);
  const [submitted, setSubmitted] = useState(false);

  const handleDownloadSpec = () => {
    alert(`[${product.name}] 기술 사양서 & CAD 도면 다운로드가 시작되었습니다: ${product.cadFileName}`);
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiryModalOpen(false);
      alert(`[${product.name}] ${quantity}개 대량 견적 요청이 접수되었습니다. 담당자가 24시간 내 이메일/전화로 연락드립니다.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 pt-20">
        {/* Top Navigation & Breadcrumb */}
        <div className="bg-slate-900 border-b border-slate-800 py-6 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors text-decoration-none"
            >
              <ArrowLeft size={14} />
              <span>공산품 카탈로그로 돌아가기</span>
            </Link>
            <div className="text-xs text-slate-400 font-mono">
              Category: {product.categoryName}
            </div>
          </div>
        </div>

        {/* Product Main Detail Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Product Visual Box */}
              <div className="lg:col-span-5 space-y-4">
                <div className="w-full h-80 sm:h-96 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-900 text-white">
                      {product.id}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded bg-blue-50 text-blue-600 border border-blue-200">
                      {product.cert}
                    </span>
                  </div>
                  <Package className="w-28 h-28 text-slate-400 group-hover:scale-105 transition-transform" />
                </div>

                {/* CAD & Data Sheet Download Card */}
                <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Download className="text-blue-400" size={20} />
                    <div>
                      <div className="text-xs font-bold">2D/3D CAD 도면 및 Spec PDF</div>
                      <div className="text-[11px] text-slate-400 font-mono">{product.cadFileName}</div>
                    </div>
                  </div>
                  <button
                    onClick={handleDownloadSpec}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    다운로드
                  </button>
                </div>
              </div>

              {/* Product Info & Specification */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1 block">
                    {product.categoryName}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {product.name}
                  </h1>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {product.desc}
                  </p>
                </div>

                {/* Price & Unit Display Box */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block">기준 단가 안내</span>
                    <span className="text-2xl font-extrabold text-slate-900">{product.price}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setInquiryModalOpen(true)}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-bold px-6 py-3 rounded-xl shadow-md text-xs transition-all"
                    >
                      <FileText size={16} />
                      <span>B2B 견적 신청하기</span>
                    </button>
                  </div>
                </div>

                {/* Key Features List */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600" />
                    핵심 제품 특징
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Specifications Table */}
                <div className="pt-4">
                  <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-slate-700" />
                    기술 규격 명세서 (Specifications)
                  </h3>
                  <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-xs text-left">
                      <tbody className="divide-y divide-slate-200">
                        {product.specsTable.map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50/50" : "bg-white"}>
                            <td className="px-4 py-3 font-semibold text-slate-700 w-1/3 border-r border-slate-200">
                              {row.label}
                            </td>
                            <td className="px-4 py-3 font-mono text-slate-900">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* INQUIRY MODAL */}
        <AnimatePresence>
          {inquiryModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden"
              >
                {/* Modal Header */}
                <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono text-blue-400">QUICK B2B QUOTE</div>
                    <h3 className="text-base font-bold text-white">{product.name} 견적 요청</h3>
                  </div>
                  <button
                    onClick={() => setInquiryModalOpen(false)}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Modal Form */}
                <form onSubmit={handleSubmitInquiry} className="p-6 space-y-4">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div><strong>제품 품번:</strong> {product.id}</div>
                    <div><strong>규격:</strong> {product.specSummary}</div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">희망 수량 (ea / set)</label>
                    <input
                      type="number"
                      min={10}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">담당자 성함</label>
                      <input
                        type="text"
                        placeholder="홍길동 팀장"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">연락처</label>
                      <input
                        type="text"
                        placeholder="010-0000-0000"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">회사명 / 사업자번호</label>
                    <input
                      type="text"
                      placeholder="(주)테크솔루션 / 000-00-00000"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">특이 요청사항 (납기일자 등)</label>
                    <textarea
                      rows={3}
                      placeholder="희망 납기일, 시험 성적서 필요 여부 등을 기재해주세요."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setInquiryModalOpen(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      disabled={submitted}
                      className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md transition-colors"
                    >
                      <Send size={14} />
                      {submitted ? "전송 중..." : "견적 요청 제출"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
