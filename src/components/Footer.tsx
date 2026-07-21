import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-lg">
                P
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">PROTECH</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              정밀 산업용품, 규격 공구, 표준 전자 및 생활 공산품 전문 유통·카탈로그 브랜드.<br />
              엄격한 품질 검수와 ISO 9001 인증으로 신뢰받는 신속 납품 시스템을 제공합니다.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-semibold text-blue-400">
                <ShieldCheck size={12} /> ISO 9001 인증
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-semibold text-emerald-400">
                <CheckCircle2 size={12} /> KC 안전인증
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">카탈로그 & 카테고리</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link href="/products?cat=machinery" className="hover:text-blue-400 transition-colors text-decoration-none">정밀 기계 & 금속 부품</Link></li>
              <li><Link href="/products?cat=electronics" className="hover:text-blue-400 transition-colors text-decoration-none">산업용 전자 & 모듈</Link></li>
              <li><Link href="/products?cat=tools" className="hover:text-blue-400 transition-colors text-decoration-none">표준 측정 & 작업 공구</Link></li>
              <li><Link href="/products?cat=consumer" className="hover:text-blue-400 transition-colors text-decoration-none">고성능 생활 & 유통 공산품</Link></li>
            </ul>
          </div>

          {/* B2B Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">B2B 고객 지원</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link href="/inquiry" className="hover:text-blue-400 transition-colors text-decoration-none font-medium text-blue-300">대량 견적 요청 (B2B Quote)</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors text-decoration-none">품질 보증 및 A/S 규정</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-decoration-none flex items-center gap-1.5"><FileText size={13} /> 2026 통합 e-카탈로그 PDF</a></li>
            </ul>
          </div>

          {/* Contact Center */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">고객센터 & 납품 문의</h4>
            <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Phone size={14} className="text-blue-400" />
                <span className="font-bold text-sm text-white">02-1588-0000</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Mail size={13} className="text-slate-400" />
                <span>support@protech-goods.co.kr</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <MapPin size={13} className="text-slate-500" />
                <span>평일 09:00 ~ 18:00 (토/일/공휴일 휴무)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PROTECH Industrial & Consumer Goods. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors text-decoration-none">개인정보 처리방침</a>
            <a href="#" className="hover:text-slate-400 transition-colors text-decoration-none">이용약관</a>
            <a href="#" className="hover:text-slate-400 transition-colors text-decoration-none">사업자 정보확인</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

