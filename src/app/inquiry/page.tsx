"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Send, FileText, CheckCircle2, ShieldCheck, PhoneCall, Upload, Paperclip } from "lucide-react";

export default function InquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    businessNo: "",
    personName: "",
    email: "",
    phone: "",
    productSku: "PT-M1001 (기본선택)",
    quantity: "100",
    deliveryDate: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 pt-20">
        {/* Page Banner */}
        <section className="bg-slate-950 text-white py-14 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <FileText size={14} /> B2B Bulk Purchase & Custom Spec Inquiry
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              B2B 대량 구매 & 공산품 견적 문의
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              원하시는 공산품 품번, 수량, 커스텀 사양을 작성해주시면 24시간 이내에 전문 담당자가 최적 단가와 납기를 계산하여 공식 견적서를 작성해드립니다.
            </p>
          </div>
        </section>

        {/* Form Container */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-xl space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">견적 요청이 성공적으로 접수되었습니다!</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  작성해주신 담당자 이메일(<strong className="text-slate-900">{formData.email || "입력 이메일"}</strong>)과 연락처로 24시간 이내 공식 견적서(PDF)를 발송해 드리겠습니다.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <Link
                    href="/products"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors text-decoration-none"
                  >
                    카탈로그 계속 둘러보기
                  </Link>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
                  >
                    추가 견적 작성하기
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                <div className="bg-slate-900 text-white p-6 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                      Q
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">공용 견적 요청서 작성</h2>
                      <span className="text-[11px] text-slate-400">세금계산서 발급 및 대량 주문 전용</span>
                    </div>
                  </div>
                  <span className="text-xs text-blue-400 font-mono flex items-center gap-1">
                    <ShieldCheck size={14} /> 보안 접수중
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  {/* Company & Person Section */}
                  <div>
                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-4 pb-2 border-b border-slate-200">
                      1. 기업 및 담당자 정보
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">회사명 (상호명) *</label>
                        <input
                          type="text"
                          placeholder="(주)프로텍테크놀로지"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">사업자 등록번호</label>
                        <input
                          type="text"
                          placeholder="000-00-00000"
                          value={formData.businessNo}
                          onChange={(e) => setFormData({ ...formData, businessNo: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">담당자 성함 & 직급 *</label>
                        <input
                          type="text"
                          placeholder="김철수 구매팀장"
                          value={formData.personName}
                          onChange={(e) => setFormData({ ...formData, personName: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">연락처 (휴대폰/직통) *</label>
                        <input
                          type="text"
                          placeholder="010-1234-5678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700">이메일 주소 (견적서 발송용) *</label>
                        <input
                          type="email"
                          placeholder="purchasing@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product Specification Section */}
                  <div>
                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-4 pb-2 border-b border-slate-200">
                      2. 요청 공산품 품번 및 납기 사양
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">희망 공산품 품번 또는 제품명 *</label>
                        <input
                          type="text"
                          placeholder="예: PT-M1001 또는 고정밀 볼트"
                          value={formData.productSku}
                          onChange={(e) => setFormData({ ...formData, productSku: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">필요 수량 (ea / set / kg) *</label>
                        <input
                          type="text"
                          placeholder="예: 500 세트"
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          required
                        />
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700">희망 납기 희망일</label>
                        <input
                          type="date"
                          value={formData.deliveryDate}
                          onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700">상세 요청사항 (특수 규격, 도면 사양, 시험성적서 필요 등)</label>
                        <textarea
                          rows={4}
                          placeholder="특수 재질 요구사항, 포장단위, 납품 장소(공장/창고) 등을 자율적으로 작성해주세요."
                          value={formData.details}
                          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Attachment Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Paperclip size={18} className="text-slate-400" />
                      <div>
                        <div className="text-xs font-semibold text-slate-700">CAD 도면 또는 사양 파일 첨부 (선택)</div>
                        <div className="text-[11px] text-slate-400">PDF, DWG, STEP, ZIP (최대 50MB)</div>
                      </div>
                    </div>
                    <label className="cursor-pointer px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
                      <Upload size={12} className="inline mr-1" /> 파일 선택
                      <input type="file" className="hidden" />
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <PhoneCall size={14} className="text-blue-600" />
                      직접 유선 상담: <strong>02-1588-0000</strong>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 text-xs transition-all"
                    >
                      <Send size={16} />
                      <span>B2B 견적 요청서 제출하기</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
