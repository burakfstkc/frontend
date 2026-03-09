"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation"; 
import { Michroma } from "next/font/google";
// DÜZELTME: Recharts eksiksiz import edildi, ApexCharts kaldırıldı.
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fontMichroma = Michroma({ subsets: ["latin"], weight: ["400"] });

// --- DİL SÖZLÜĞÜ (i18n) ---
const translations = {
    tr: {
        trade: "Al-Sat", wallet: "Cüzdan", news: "Haber", settings: "Ayar",
        totalAssets: "Toplam Varlık", live: "CANLI", myAssets: "Varlıklarım",
        symbol: "Sembol", qty: "Adet", price: "Fiyat", total: "Toplam",
        buy: "AL", sell: "SAT", sendOrder: "EMRİ GÖNDER", processing: "İŞLENİYOR...",
        searchPlaceholder: "Hisse Ara (örn: GARAN)", noAssets: "Henüz hisse almadın sadıcım...",
        buyOrder: "ALIM EMRİ GÖNDER", sellOrder: "SATIŞ EMRİ GÖNDER", estimated: "Tahmini Tutar",
        transHistory: "İşlem Geçmişi", type: "İşlem", date: "Tarih", watchlist: "İzleme Listesi",
        newsFeed: "Piyasa Haberleri", source: "Kaynak", emptyList: "Liste boş..."
    },
    en: {
        trade: "Trade", wallet: "Wallet", news: "News", settings: "Settings",
        totalAssets: "Total Assets", live: "LIVE", myAssets: "My Assets",
        symbol: "Symbol", qty: "Qty", price: "Price", total: "Total",
        buy: "BUY", sell: "SELL", sendOrder: "SEND ORDER", processing: "PROCESSING...",
        searchPlaceholder: "Search Stock (e.g. AAPL)", noAssets: "No assets yet...",
        buyOrder: "SEND BUY ORDER", sellOrder: "SEND SELL ORDER", estimated: "Est. Total",
        transHistory: "Transaction History", type: "Type", date: "Date", watchlist: "Watchlist",
        newsFeed: "Market News", source: "Source", emptyList: "List is empty..."
    }
};

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // --- DİL AYARI ---
  const langParam = searchParams.get('lang');
  const [lang, setLang] = useState("tr");

  useEffect(() => {
      if (langParam) {
          const selected = langParam.toLowerCase() === 'en' ? 'en' : 'tr';
          setLang(selected);
          localStorage.setItem('appLang', selected);
      } else {
          const stored = localStorage.getItem('appLang');
          if (stored) {
              setLang(stored);
              const newUrl = window.location.pathname + `?lang=${stored}`;
              window.history.replaceState({}, '', newUrl);
          }
      }
  }, [langParam]);

  const t = translations[lang as keyof typeof translations] || translations.tr;

  const [activeTab, setActiveTab] = useState("TRADE");
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioVal, setPortfolioVal] = useState<string>("---");
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = `/login?lang=${lang}`;
    } else {
        setIsLoading(false);
        fetchPortfolioSummary(token);
        fetchMyStocks(token);
    }
  }, [lang]);

  const fetchPortfolioSummary = async (token: string) => {
      try {
          const res = await fetch("http://localhost:8000/portfolio/summary", {
              headers: { "Authorization": `Bearer ${token}` }
          });
          if (res.ok) {
              const data = await res.json();
              const formattedVal = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'tr-TR', { style: 'currency', currency: 'TRY' }).format(data.total_portfolio_value);
              setPortfolioVal(formattedVal);
          }
      } catch (error) { console.error("Özet hatası:", error); }
  }

  const fetchMyStocks = async (token: string) => {
      try {
          const res = await fetch("http://localhost:8000/portfolio/summary", {
              headers: { "Authorization": `Bearer ${token}` }
          });
          if (res.ok) {
              const data = await res.json();
              setPortfolioItems(data.details);
          }
      } catch (error) { console.error("Tablo hatası:", error); }
  }

  if (isLoading) {
      return (
        <div className="flex h-screen w-full items-center justify-center bg-[#020617] text-emerald-500">
            <span className="animate-pulse font-mono tracking-widest">GÜVENLİK KONTROLÜ...</span>
        </div>
      );
  }

  const refreshData = () => {
      const token = localStorage.getItem("token");
      if(token) {
          fetchPortfolioSummary(token);
          fetchMyStocks(token);
      }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "TRADE": return <TradeView items={portfolioItems} onRefresh={refreshData} t={t} />;
      case "WALLET": return <WalletView t={t} />;
      case "NEWS": return <NewsView t={t} />;
      case "SETTINGS": return <SettingsView t={t} />;
      default: return <TradeView items={portfolioItems} onRefresh={refreshData} t={t} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#020617] text-slate-200 selection:bg-emerald-500/30">
      {/* SIDEBAR */}
      <aside className="flex w-20 flex-col items-center border-r border-white/5 bg-slate-950/50 backdrop-blur-xl py-6 z-20">
        <Link href={`/?lang=${lang}`}>
            <div className={`mb-8 text-xl font-bold cursor-pointer ${fontMichroma.className} hover:scale-110 transition-transform`}>
                <span className="text-emerald-500">B</span><span className="text-rose-500">L</span>
            </div>
        </Link>
        <nav className="flex flex-1 flex-col gap-6 w-full items-center">
            {[{ id: "TRADE", icon: "T", label: t.trade }, { id: "WALLET", icon: "W", label: t.wallet }, { id: "NEWS", icon: "N", label: t.news }, { id: "SETTINGS", icon: "S", label: t.settings }].map((item) => (
                <button key={item.id} onClick={() => setActiveTab(item.id)} className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${activeTab === item.id ? 'bg-indigo-500/20 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}`}>
                    <span className="text-[10px] font-bold tracking-widest">{item.icon}</span>
                    {activeTab === item.id && <div className="absolute left-0 h-6 w-1 rounded-r-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />}
                </button>
            ))}
        </nav>
        <button onClick={() => { localStorage.removeItem("token"); localStorage.removeItem("appLang"); window.location.href=`/login?lang=${lang}`; }} className="mt-auto group h-10 w-10 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 hover:text-rose-400 transition-all flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
        </button>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        <div className="absolute top-[-200px] left-[20%] h-[500px] w-[500px] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />
        <header className="flex h-16 items-center justify-between border-b border-white/5 bg-[#020617]/80 px-6 backdrop-blur-md z-10 shrink-0">
             <div className="flex items-center gap-4">
                <h1 className={`${fontMichroma.className} text-xl text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]`}>BIST<span className="text-slate-600">30</span></h1>
                <div className="hidden sm:flex gap-3 text-xs font-mono bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5"><span className="text-emerald-400 flex items-center gap-2"><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>{t.live}</span></div>
            </div>
             <div className="flex items-center gap-6">
                 <div className="text-right hidden sm:block">
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{t.totalAssets}</div>
                    <div className={`text-sm font-bold font-mono tracking-wide ${portfolioVal === "---" ? "text-slate-500" : "text-emerald-400"}`}>
                        {portfolioVal}
                    </div>
                </div>
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 border-2 border-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer hover:scale-105 transition-transform"></div>
            </div>
        </header>
        <div className="flex-1 overflow-hidden relative">{renderContent()}</div>
      </main>
    </div>
  );
}

// --- TRADE VIEW (ALAN GRAFİĞİ + SAĞLAM AL/SAT) ---
function TradeView({ items, onRefresh, t }: { items: any[], onRefresh: () => void, t: any }) {
    const [symbol, setSymbol] = useState("THYAO"); 
    const [price, setPrice] = useState<number | null>(null);
    const [historyData, setHistoryData] = useState<any[]>([]); // Grafik verisi
    const [search, setSearch] = useState("");
    const [period, setPeriod] = useState("1mo");
    
    // Alım Satım ve İzleme Listesi
    const [mode, setMode] = useState("BUY"); 
    const [quantity, setQuantity] = useState<string>("");
    const [processing, setProcessing] = useState(false);
    const [watchlist, setWatchlist] = useState<any[]>([]);
    const [isWatched, setIsWatched] = useState(false);

    useEffect(() => { 
        fetchStockData(symbol, period);
        fetchWatchlist();
    }, [symbol, period]);

    const fetchWatchlist = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await fetch("http://localhost:8000/watchlist", { headers: { "Authorization": `Bearer ${token}` } });
            if (res.ok) {
                const data = await res.json();
                setWatchlist(data);
                setIsWatched(data.some((w: any) => w.symbol === symbol));
            }
        } catch (error) { console.error("Watchlist hatası:", error); }
    };

    const toggleWatchlist = async () => {
        const token = localStorage.getItem("token");
        if (isWatched) {
            await fetch(`http://localhost:8000/watchlist/${symbol}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
        } else {
            await fetch("http://localhost:8000/watchlist", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                body: JSON.stringify({ symbol: symbol })
            });
        }
        fetchWatchlist();
    };

    const fetchStockData = async (ticker: string, timePeriod: string) => {
        const token = localStorage.getItem("token");
        try {
            const priceRes = await fetch(`http://localhost:8000/price/${ticker}`, { headers: { "Authorization": `Bearer ${token}` } });
            if (priceRes.ok) {
                const data = await priceRes.json();
                setPrice(data.live_price);
            }
            const historyRes = await fetch(`http://localhost:8000/history/${ticker}?period=${timePeriod}`, { headers: { "Authorization": `Bearer ${token}` } });
            if (historyRes.ok) {
                const hData = await historyRes.json();
                // Veriyi Area Chart için formatla
                const formatted = hData.map((d: any) => ({
                    date: d.date,
                    price: d.close || d.price // Hem yeni hem eski backend ile uyumlu
                }));
                setHistoryData(formatted);
            }
        } catch (error) { console.error("Hata:", error); }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && search.trim() !== "") {
            const newSymbol = search.toUpperCase();
            setSymbol(newSymbol);
            setSearch("");      
        }
    };

    const handleTransaction = async () => {
        if (!price || !quantity) return;
        const qty = Number(quantity);
        if (qty <= 0) return;

        setProcessing(true);
        const token = localStorage.getItem("token");

        try {
            const portRes = await fetch("http://localhost:8000/portfolio/", { headers: { "Authorization": `Bearer ${token}` } });
            const rawPortfolio = await portRes.json();
            const existingItem = rawPortfolio.find((p: any) => p.symbol === symbol);

            if (mode === "BUY") {
                if (existingItem) {
                    const newQty = existingItem.quantity + qty;
                    await fetch(`http://localhost:8000/portfolio/${existingItem.id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
                    await fetch("http://localhost:8000/portfolio/", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                        body: JSON.stringify({ symbol: symbol, quantity: newQty, average_cost: price })
                    });
                } else {
                    await fetch("http://localhost:8000/portfolio/", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                        body: JSON.stringify({ symbol: symbol, quantity: qty, average_cost: price })
                    });
                }
                onRefresh(); setQuantity("");

            } else {
                if (!existingItem) { alert(t.noAssets); setProcessing(false); return; }
                if (qty > existingItem.quantity) { alert(`Hata: Elde ${existingItem.quantity} var.`); setProcessing(false); return; }

                if (qty === existingItem.quantity) {
                    await fetch(`http://localhost:8000/portfolio/${existingItem.id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
                } else {
                    const remainingQty = existingItem.quantity - qty;
                    await fetch(`http://localhost:8000/portfolio/${existingItem.id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
                    await fetch("http://localhost:8000/portfolio/", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                        body: JSON.stringify({ symbol: symbol, quantity: remainingQty, average_cost: existingItem.average_cost }) 
                    });
                }
                onRefresh(); setQuantity("");
            }
        } catch (err) { console.error(err); alert("İşlem hatası!"); } 
        finally { setProcessing(false); }
    };

    const timeframes = [{ label: "1G", val: "1d" }, { label: "1H", val: "5d" }, { label: "1A", val: "1mo" }, { label: "1Y", val: "1y" }];

    // Renk Belirleme (Area Chart)
    const startPrice = historyData.length > 0 ? historyData[0].price : 0;
    const endPrice = historyData.length > 0 ? historyData[historyData.length - 1].price : 0;
    const isProfit = endPrice >= startPrice; 
    const chartColor = isProfit ? "#10b981" : "#e11d48"; 

    return (
        <div className="h-full grid grid-cols-12 grid-rows-12 gap-1 p-1 overflow-y-auto lg:overflow-hidden">
            {/* GRAFİK ALANI */}
            <div className="col-span-12 lg:col-span-9 row-span-8 bg-slate-900/20 border border-white/5 rounded-lg relative overflow-hidden group min-h-[300px] flex flex-col">
                <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-4 z-20 items-center justify-between pointer-events-none">
                    <div className="flex gap-4 pointer-events-auto">
                        <div className="relative group/search">
                             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500 group-focus-within/search:text-emerald-400 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div>
                            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={handleKeyDown} className="block w-32 sm:w-48 p-2 pl-10 text-xs sm:text-sm text-white border border-white/10 rounded-lg bg-black/60 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 placeholder-slate-400 transition-all shadow-lg backdrop-blur-md" placeholder={t.searchPlaceholder} />
                        </div>
                        <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-lg border border-white/10 backdrop-blur shadow-lg min-w-[120px]">
                            <span className="font-bold text-white tracking-wider text-lg">{symbol}</span>
                            {/* YILDIZ */}
                            <button onClick={toggleWatchlist} className={`hover:scale-110 transition-transform ${isWatched ? "text-yellow-400" : "text-slate-600 hover:text-yellow-200"}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isWatched ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            </button>
                            <span className={`text-xl font-mono font-bold ${price ? 'text-emerald-400' : 'text-rose-400'}`}>{price ? `${price} ₺` : "---"}</span>
                        </div>
                    </div>
                    <div className="flex bg-black/60 p-1 rounded-lg border border-white/10 backdrop-blur shadow-lg pointer-events-auto">
                        {timeframes.map((t) => ( <button key={t.val} onClick={() => setPeriod(t.val)} className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${period === t.val ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>{t.label}</button> ))}
                    </div>
                </div>
                {/* ALAN GRAFİĞİ */}
                <div className="flex-1 w-full h-full pt-16 pr-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} minTickGap={30} />
                            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={['auto', 'auto']} width={40} />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px' }} itemStyle={{ color: chartColor }} labelStyle={{ color: '#94a3b8' }} />
                            <Area type="monotone" dataKey="price" stroke={chartColor} strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" animationDuration={500} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
            {/* İZLEME LİSTESİ */}
            <div className="col-span-12 lg:col-span-3 row-span-8 bg-slate-900/20 border border-white/5 rounded-lg flex flex-col font-mono text-xs overflow-hidden min-h-[300px]">
                <div className="p-3 border-b border-white/5 font-bold text-slate-400 flex justify-between bg-white/[0.02]"><span>{t.watchlist}</span><span className="text-xs">★</span></div>
                <div className="flex-1 overflow-y-auto scrollbar-hide p-2 space-y-1">
                    {watchlist.length === 0 ? (
                        <div className="text-center text-slate-600 mt-4 italic">{t.emptyList}</div>
                    ) : (
                        watchlist.map((item, i) => (
                            <div key={i} onClick={() => setSymbol(item.symbol)} className="flex justify-between items-center p-2 rounded cursor-pointer hover:bg-white/5 group border border-transparent hover:border-white/5 transition-all">
                                <span className={`font-bold ${item.symbol === symbol ? "text-indigo-400" : "text-white"}`}>{item.symbol}</span>
                                <span className="text-slate-500 text-[10px] group-hover:text-emerald-400">GÖSTER &rarr;</span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* VARLIKLARIM */}
            <div className="col-span-12 lg:col-span-8 row-span-4 bg-slate-900/20 border border-white/5 rounded-lg p-5 overflow-auto min-h-[200px]">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex justify-between items-center">
                    <span>{t.myAssets}</span>
                    <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300">{items.length}</span>
                </h3>
                <table className="w-full text-left text-sm">
                    <thead><tr className="text-slate-500 border-b border-white/5 text-xs uppercase"><th className="pb-2">{t.symbol}</th><th className="pb-2">{t.qty}</th><th className="pb-2">{t.price}</th><th className="pb-2 text-right">{t.total}</th></tr></thead>
                    <tbody className="text-slate-300 font-mono">
                        {items.length === 0 ? (
                            <tr><td colSpan={4} className="py-4 text-center text-slate-600 italic">{t.noAssets}</td></tr>
                        ) : (
                            items.map((item, i) => (
                                <tr key={i} className="border-b border-white/[0.02] hover:bg-white/5 transition-colors">
                                    <td className="py-2 text-white font-bold">{item.symbol}</td>
                                    <td className="py-2">{item.quantity}</td>
                                    <td className="py-2">{item.live_price} ₺</td>
                                    <td className="py-2 text-right text-emerald-400">{item.total_value} ₺</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* AL/SAT EKRANI */}
            <div className="col-span-12 lg:col-span-4 row-span-4 bg-slate-900/20 border border-white/5 rounded-lg p-5 flex flex-col justify-between min-h-[200px]">
                <div className="flex gap-2 mb-2">
                    <button onClick={() => setMode("BUY")} className={`flex-1 py-2 rounded text-white text-xs font-bold transition-all ${mode === "BUY" ? "bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-105" : "bg-white/5 text-slate-400 hover:bg-white/10"}`}>{t.buy}</button>
                    <button onClick={() => setMode("SELL")} className={`flex-1 py-2 rounded text-white text-xs font-bold transition-all ${mode === "SELL" ? "bg-rose-600 shadow-[0_0_15px_rgba(225,29,72,0.4)] scale-105" : "bg-white/5 text-slate-400 hover:bg-white/10"}`}>{t.sell}</button>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                        <span>{t.symbol}</span><span className={mode === "BUY" ? "text-emerald-400" : "text-rose-400"}>{symbol}</span>
                    </div>
                    <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} className={`w-full bg-white/[0.03] border rounded px-3 py-2 text-white text-sm outline-none transition-colors ${mode === "BUY" ? "focus:border-emerald-500 border-white/10" : "focus:border-rose-500 border-white/10"}`} placeholder={t.qty} />
                    <div className="flex justify-between text-xs text-slate-400 mt-1"><span>{t.estimated}:</span><span className="text-white font-mono">{price && quantity ? (price * parseInt(quantity)).toFixed(2) : "0.00"} ₺</span></div>
                </div>
                <button onClick={handleTransaction} disabled={processing || !price || !quantity} className={`w-full mt-2 py-3 rounded text-white font-bold text-xs transition-all ${processing ? 'bg-slate-600 cursor-not-allowed' : mode === "BUY" ? 'bg-indigo-600 hover:bg-indigo-500 hover:shadow-[0_0_15px_#6366f1]' : 'bg-rose-600 hover:bg-rose-500 hover:shadow-[0_0_15px_#e11d48]'}`}>
                    {processing ? t.processing : (mode === "BUY" ? t.buyOrder : t.sellOrder)}
                </button>
            </div>
        </div>
    );
}

// ... (WalletView, NewsView, SettingsView fonksiyonları AYNI)
function WalletView({ t }: { t: any }) { 
    const [transactions, setTransactions] = useState<any[]>([]);
    
    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:8000/transactions`, { headers: { "Authorization": `Bearer ${token}` } })
            .then(res => res.json())
            .then(data => setTransactions(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="h-full flex flex-col p-6 animate-[fadeIn_0.5s] overflow-hidden">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">📜</span>
                {t.transHistory}
            </h2>
            <div className="flex-1 overflow-auto rounded-xl border border-white/5 bg-slate-900/20">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-slate-400 sticky top-0"><tr className="text-xs uppercase"><th className="p-3">{t.date}</th><th className="p-3">{t.type}</th><th className="p-3">{t.symbol}</th><th className="p-3">{t.qty}</th><th className="p-3">{t.price}</th><th className="p-3 text-right">{t.total}</th></tr></thead>
                    <tbody className="text-slate-300 font-mono">
                        {transactions.map((tr, i) => (
                            <tr key={i} className="border-b border-white/[0.02] hover:bg-white/5">
                                <td className="p-3 text-xs text-slate-500">{new Date(tr.timestamp).toLocaleDateString()}</td>
                                <td className={`p-3 font-bold ${tr.type === "AL" ? "text-emerald-400" : "text-rose-400"}`}>{tr.type}</td>
                                <td className="p-3 font-bold">{tr.symbol}</td>
                                <td className="p-3">{tr.quantity}</td>
                                <td className="p-3">{tr.price} ₺</td>
                                <td className="p-3 text-right text-white">{tr.total_amount.toFixed(2)} ₺</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {transactions.length === 0 && <div className="p-10 text-center text-slate-600 italic">{t.emptyList}</div>}
            </div>
        </div>
    ); 
}

function NewsView({ t }: { t: any }) { 
    const [news, setNews] = useState<any[]>([]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:8000/news`, { headers: { "Authorization": `Bearer ${token}` } })
            .then(res => res.json())
            .then(data => setNews(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="h-full flex flex-col p-6 animate-[fadeIn_0.5s] overflow-hidden">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400">📰</span>
                {t.newsFeed}
            </h2>
            <div className="flex-1 overflow-auto space-y-4 pr-2">
                {news.map((n, i) => (
                    <a key={i} href={n.link} target="_blank" className="block bg-slate-900/40 border border-white/5 p-4 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all group">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs text-emerald-400 font-bold tracking-widest">{n.publisher}</span>
                            <span className="text-xs text-slate-500">{n.time}</span>
                        </div>
                        <h3 className="text-white font-bold text-lg group-hover:text-indigo-300 transition-colors">{n.title}</h3>
                    </a>
                ))}
            </div>
        </div>
    ); 
}

function SettingsView({ t }: { t: any }) { return <div className="h-full flex items-center justify-center flex-col gap-6 animate-[fadeIn_0.5s]"><h2 className="text-2xl font-bold text-white">{t.settings}</h2><p className="text-slate-500">v1.0.0 - BullLine Terminal</p></div>; }