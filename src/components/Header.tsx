"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText, Search, ShieldCheck, ArrowRight, PackageCheck } from "lucide-react";

const navLinks = [
  { href: "/", label: "홈" },
  { href: "/products", label: "공산품 카탈로그" },
  { href: "/inquiry", label: "B2B 견적 문의" },
  { href: "/about", label: "품질 보증 & 인증" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-lg shadow-slate-950/20"
          : "bg-slate-900 text-white border-b border-slate-800/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 text-decoration-none group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:scale-105 transition-transform">
            P
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
              PROTECH <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-400/30">공산품</span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium tracking-wider uppercase">Industrial & Consumer Goods</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors text-decoration-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-lg border border-slate-700 transition-all text-decoration-none"
          >
            <Search size={14} className="text-blue-400" />
            <span>제품 검색</span>
          </Link>

          <Link
            href="/inquiry"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold text-xs shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 transition-all text-decoration-none"
          >
            <FileText size={15} />
            <span>견적 & 구매 문의</span>
          </Link>

          {/* Mobile menu button */}
          <button
            aria-label="메뉴 열기"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-300 hover:text-white md:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-blue-400 border-b border-slate-800/50 text-decoration-none"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/inquiry"
            onClick={() => setIsOpen(false)}
            className="block text-center mt-3 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold text-decoration-none"
          >
            B2B 대량 견적 요청하기
          </Link>
        </div>
      )}
    </header>
  );
}

