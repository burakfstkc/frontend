"use client";

import { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation"; 
import { Michroma } from "next/font/google";

const fontMichroma = Michroma({ subsets: ["latin"], weight: ["400"] });

function HomeContent() {
  const searchParams = useSearchParams();
  const urlLang = searchParams.get("lang"); 

  const [lang, setLang] = useState<"TR" | "EN">("TR");

  useEffect(() => {
    if (urlLang === "EN") setLang("EN");
    else setLang("TR");
  }, [urlLang]);

  const cardStyles = {
    emerald: {
      border: "hover:border-emerald-500/30",
      text: "group-hover:text-emerald-400",
      blur: "group-hover:bg-emerald-500/20",
      line: "via-emerald-500",
      shadow: "hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)]",
      glowColor: "bg-emerald-500/10"
    },
    indigo: {
      border: "hover:border-indigo-500/30",
      text: "group-hover:text-indigo-400",
      blur: "group-hover:bg-indigo-500/20",
      line: "via-indigo-500",
      shadow: "hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)]",
      glowColor: "bg-indigo-500/10"
    },
    rose: {
      border: "hover:border-rose-500/30",
      text: "group-hover:text-rose-400",
      blur: "group-hover:bg-rose-500/20",
      line: "via-rose-500",
      shadow: "hover:shadow-[0_0_40px_-10px_rgba(244,63,94,0.5)]",
      glowColor: "bg-rose-500/10"
    },
    slate: {
      border: "hover:border-slate-500/30",
      text: "group-hover:text-slate-200",
      blur: "group-hover:bg-slate-500/20",
      line: "via-slate-400",
      shadow: "hover:shadow-[0_0_40px_-10px_rgba(148,163,184,0.5)]",
      glowColor: "bg-slate-500/10"
    }
  };

  const content = {
    TR: {
      markets: "Piyasalar",
      features: "Özellikler",
      news: "Haberler",
      analysis: "Analizler",
      login: "GİRİŞ YAP",
      connection: "Connection:",
      stable: "Stable",
      heroTitle1: "Sadece İzleme",
      heroTitle2: "Piyasayı Yönet",
      heroDesc: "Derinlik tabloları, AKD analizleri ve gerçek zamanlı portföy yönetimi. Borsa İstanbul'un en hızlı ve güvenli hibrit terminali.",
      startBtn: "TERMINALI BAŞLAT",
      demoBtn: "DEMO MODU",
      cards: [
        { title: "Portföy", desc: "Canlı varlık takibi.", key: "emerald" },
        { title: "Emirler", desc: "Hızlı alım-satım.", key: "indigo" },
        { title: "Derinlik", desc: "Kademe analizi.", key: "rose" },
        { title: "Güvenlik", desc: "Şifreli koruma.", key: "slate" },
      ]
    },
    EN: {
      markets: "Markets",
      features: "Features",
      news: "News",
      analysis: "Analysis",
      login: "LOGIN",
      connection: "System Status:",
      stable: "Online",
      heroTitle1: "Don't Just Watch",
      heroTitle2: "Rule the Market",
      heroDesc: "Depth charts, brokerage analysis, and real-time portfolio management. The fastest and most secure hybrid terminal for Borsa Istanbul.",
      startBtn: "LAUNCH TERMINAL",
      demoBtn: "DEMO MODE",
      cards: [
        { title: "Portfolio", desc: "Live asset tracking.", key: "emerald" },
        { title: "Orders", desc: "Fast execution.", key: "indigo" },
        { title: "Depth", desc: "Level 2 analysis.", key: "rose" },
        { title: "Security", desc: "Encrypted vault.", key: "slate" },
      ]
    }
  };

  const t = content[lang];

  return (
    <div className="flex min-h-screen flex-col items-center overflow-x-hidden bg-[#020617] text-slate-200 selection:bg-emerald-500/30">
      
      {/* ARKA PLAN */}
      <div className="absolute top-[-20%] left-[-10%] h-[800px] w-[800px] rounded-full bg-emerald-900/10 blur-[150px]" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[800px] w-[800px] rounded-full bg-rose-900/10 blur-[150px]" />
      <div className="absolute top-[10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-900/20 blur-[150px]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 flex w-full justify-center border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl transition-all duration-500">
        <div className="grid grid-cols-12 w-full max-w-[1920px] items-center p-3 px-4 sm:px-6">
          
          {/* SOL: DİL + CONNECTION */}
          <div className="col-span-5 flex items-center gap-2 sm:gap-4 justify-start">
            <div className="flex items-center gap-1 border border-white/10 bg-black/40 px-1.5 py-1 rounded-full backdrop-blur-md select-none shadow-inner shadow-white/5 flex-shrink-0">
               <span onClick={() => setLang("TR")} className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold cursor-pointer transition-all duration-300 ${lang === "TR" ? "bg-emerald-900/30 text-emerald-400 border border-emerald-500/20" : "text-slate-600 hover:text-slate-300"}`}>TR</span>
               <span onClick={() => setLang("EN")} className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold cursor-pointer transition-all duration-300 ${lang === "EN" ? "bg-emerald-900/30 text-emerald-400 border border-emerald-500/20" : "text-slate-600 hover:text-slate-300"}`}>EN</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md shadow-lg shadow-black/20 overflow-hidden whitespace-nowrap">
              <div className="flex items-center gap-[2px] h-3"> 
                <div className="w-[2px] h-1.5 bg-rose-500/80 rounded-full animate-[bounce_2s_infinite]"></div>
                <div className="w-[2px] h-3 bg-emerald-400 rounded-full animate-[pulse_1s_infinite] shadow-[0_0_8px_rgba(52,211,153,0.6)]"></div>
                <div className="w-[2px] h-2 bg-rose-500/80 rounded-full animate-[bounce_1.5s_infinite]"></div>
              </div>
              <span className="text-[9px] font-medium uppercase tracking-widest text-slate-400">
                <span className="hidden xl:inline">{t.connection} </span> 
                <span className="text-emerald-400 font-bold drop-shadow-sm">{t.stable}</span>
              </span>
            </div>
          </div>

          {/* MERKEZ: LOGO */}
          <div className="col-span-2 flex flex-col items-center justify-center group cursor-pointer">
            <div className="relative flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 lg:h-10 lg:w-10 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] transition-transform duration-500 group-hover:scale-110">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                <path d="M12 2v20"/>
              </svg>
              <div className="absolute inset-0 bg-white/30 blur-xl -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className={`flex flex-col items-center leading-none ${fontMichroma.className} mt-1`}>
              <div className="flex items-center text-xl lg:text-3xl tracking-tight relative whitespace-nowrap">
                <span className="text-emerald-400 mr-[1px]" style={{ textShadow: "0 0 20px rgba(52, 211, 153, 0.8)" }}>BULL</span>
                <span className="text-rose-500" style={{ textShadow: "0 0 20px rgba(251, 113, 133, 0.8)" }}>LINE</span>
              </div>
              <span className="w-full text-center rounded-full border border-indigo-500/30 bg-indigo-500/10 py-[1px] text-[6px] lg:text-[8px] font-bold tracking-[0.3em] text-indigo-300 uppercase shadow-[0_0_10px_-2px_rgba(99,102,241,0.5)]">
                TRADING
              </span>
            </div>
          </div>

          {/* SAĞ: MENÜ & GİRİŞ */}
          <div className="col-span-5 flex items-center justify-end gap-2 lg:gap-4">
            <div className="hidden xl:flex items-center gap-1">
              {[t.markets, t.features, t.news, t.analysis].map((item) => (
                <Link key={item} href="#">
                  <button className="relative group px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                    <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-emerald-400 transition-colors duration-300 whitespace-nowrap">
                      {item}
                    </span>
                    <div className="absolute bottom-1 left-1/2 w-0 h-[1.5px] bg-emerald-500 opacity-0 group-hover:w-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                  </button>
                </Link>
              ))}
            </div>
            <div className="hidden xl:block h-6 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent mx-1"></div>
            
            <Link href={`/login?lang=${lang}`}>
              <button className="group relative rounded-full p-[1px] transition-all duration-300 hover:shadow-[0_0_25px_-5px_rgba(16,185,129,0.4)] hover:-translate-y-1 active:scale-95 flex-shrink-0">
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div className="relative flex items-center justify-center rounded-full bg-slate-950/80 px-5 py-2 backdrop-blur-sm transition-all group-hover:bg-slate-900">
                  <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-[10px] lg:text-xs font-bold text-transparent group-hover:text-white transition-colors uppercase tracking-wide whitespace-nowrap">
                    {t.login}
                  </span>
                </div>
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="z-10 flex flex-col items-center text-center px-4 max-w-7xl mt-40 pb-20">
        <h1 className="mb-10 text-5xl sm:text-6xl font-extrabold tracking-tighter lg:text-8xl text-white drop-shadow-2xl">
          {t.heroTitle1} <br />
          <span className="bg-gradient-to-r from-emerald-400 via-indigo-300 to-rose-400 bg-clip-text text-transparent filter drop-shadow-[0_0_30px_rgba(129,140,248,0.3)]">
            {t.heroTitle2}
          </span>
        </h1>
        <p className="mb-14 max-w-3xl text-sm sm:text-base lg:text-xl leading-relaxed text-slate-400 font-medium px-4">
          {t.heroDesc}
        </p>

        {/* --- YENİLENEN BUTONLAR ALANI --- */}
        <div className="flex flex-col sm:flex-row gap-6 mb-24 w-full justify-center">
          
          {/* 1. TERMINALI BAŞLAT (PREMIUM SHINY BUTON) */}
          <Link href={`/login?lang=${lang}`}>
            <button className="group relative h-14 lg:h-16 w-full sm:w-auto min-w-[200px] overflow-hidden rounded-full shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] active:scale-95">
              {/* Arka Plan Gradient (Hareketli) */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-[length:200%_100%] transition-all duration-700 group-hover:bg-right" />
              
              {/* Işıltı Efekti (Şimşek gibi geçer) */}
              <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_100%] bg-[position:-100%_0] transition-[background-position] duration-1000 group-hover:bg-[position:200%_0]" />
              
              {/* İçerik ve İkon */}
              <div className="relative flex h-full items-center justify-center px-8 gap-2">
                <span className="text-sm lg:text-base font-bold tracking-widest text-white drop-shadow-md">
                  {t.startBtn}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-emerald-100 transition-transform duration-300 group-hover:translate-x-1">
                  <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" />
                </svg>
              </div>
            </button>
          </Link>

          {/* 2. DEMO MODU (GLASS/GHOST BUTON) */}
          <button className="group relative h-14 lg:h-16 w-full sm:w-auto min-w-[200px] overflow-hidden rounded-full bg-slate-900/30 backdrop-blur-md border border-slate-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:-translate-y-1 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)] active:scale-95">
             <div className="relative flex h-full items-center justify-center px-8 gap-2">
               {/* Yanıp Sönen Canlılık Işığı */}
               <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              <span className="text-sm lg:text-base font-bold tracking-widest text-slate-300 transition-colors group-hover:text-indigo-200">
                {t.demoBtn}
              </span>
            </div>
          </button>
        </div>

        {/* ÖZELLİK KARTLARI */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 w-full text-left">
          {[
            {icon:"💼", ...t.cards[0], key: "emerald"},
            {icon:"⚡", ...t.cards[1], key: "indigo"},
            {icon:"📊", ...t.cards[2], key: "rose"},
            {icon:"🛡️", ...t.cards[3], key: "slate"},
          ].map((item, i) => {
            // @ts-ignore
            const s = cardStyles[item.key];
            return (
              <div key={i} className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-6 lg:p-8 transition-all duration-500 hover:-translate-y-2 ${s.border} ${s.shadow}`}>
                <div className={`absolute -top-20 -right-20 h-40 w-40 rounded-full blur-[50px] transition-all duration-500 group-hover:opacity-100 opacity-0 ${s.glowColor} ${s.blur}`}></div>
                <div className={`mb-6 text-3xl lg:text-4xl opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ${s.text}`}>{item.icon}</div>
                <h3 className="mb-2 text-sm lg:text-base font-bold text-slate-200 tracking-wide">{item.title}</h3>
                <p className="text-xs lg:text-sm text-slate-500 group-hover:text-slate-400 transition-colors leading-relaxed">{item.desc}</p>
                <div className={`absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-transparent ${s.line} to-transparent transition-all duration-700 group-hover:w-full opacity-50`} />
              </div>
            );
          })}
        </div>
      </div>

      <footer className="absolute bottom-4 text-[10px] font-mono tracking-widest text-slate-800 uppercase">
        BullLine Trading • v1.0
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020617] text-white flex items-center justify-center">Loading BullLine...</div>}>
      <HomeContent />
    </Suspense>
  );
}