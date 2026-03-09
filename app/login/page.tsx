"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; 
import { useSearchParams } from "next/navigation";
import { Michroma } from "next/font/google";

const fontMichroma = Michroma({ subsets: ["latin"], weight: ["400"] });

function LoginForm() {
  const router = useRouter(); 
  const searchParams = useSearchParams();
  const urlLang = searchParams.get("lang");
  
  const [lang, setLang] = useState<"TR" | "EN">(urlLang === "EN" ? "EN" : "TR");
  const [isLogin, setIsLogin] = useState(true);

  // --- STATE'LER ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --- GÜNCELLENEN FONKSİYON (Gerçek Backend Bağlantısı) ---
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); 

    if (isLogin) {
        setLoading(true);
        try {
            console.log("Backend'e bağlanılıyor...", { email, password });

            // 1. GERÇEK İSTEK (Simülasyon silindi)
            // Backend portun 8000 ise burası çalışır. Değilse portu değiştir.
            const response = await fetch("http://127.0.0.1:8000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            // 2. Cevabı Al
            const data = await response.json();

            // 3. Hata Kontrolü (Backend 200 OK demediyse hata fırlat)
            if (!response.ok) {
                throw new Error(data.detail || (lang === "TR" ? "Giriş başarısız!" : "Login failed!"));
            }

            // 4. Başarılı!
            console.log("Giriş Başarılı:", data);
            
            // Token varsa kaydet
            if (data.access_token || data.token) {
                localStorage.setItem("token", data.access_token || data.token);
            }

            // Yönlendir
            router.push("/dashboard"); 

        } catch (err: any) {
            console.error("Login Hatası:", err);
            // Kullanıcıya gerçek hata mesajını göster
            setError(lang === "TR" ? "Sunucuya bağlanılamadı veya bilgiler hatalı!" : "Connection failed or invalid credentials!");
        } finally {
            setLoading(false);
        }
    } else {
        alert(lang === "TR" ? "Kayıt özelliği yakında!" : "Registration coming soon!");
    }
  };

  const content = {
    TR: {
      loginTitle: "Sisteme Giriş",
      registerTitle: "Hesap Oluştur",
      loginDesc: "Terminal ayarlarına erişmek için kimliğini doğrula.",
      registerDesc: "Profesyonel trader ekosistemine katıl.",
      username: "Kullanıcı Adı",
      email: "E-Posta",
      password: "Şifre",
      passwordConfirm: "Şifre Tekrar",
      forgotPass: "Şifremi Unuttum?",
      btnConnect: "Bağlantıyı Kur",
      btnRegister: "Kaydı Tamamla",
      noAccount: "Hesabın yok mu?",
      haveAccount: "Zaten üye misin?",
      registerNow: "Hemen Kayıt Ol",
      loginNow: "Giriş Yap",
      backHome: "Ana Sayfa",
      loading: "Bağlanılıyor..."
    },
    EN: {
      loginTitle: "System Login",
      registerTitle: "Create Account",
      loginDesc: "Verify identity to access terminal settings.",
      registerDesc: "Join the professional trader ecosystem.",
      username: "Username",
      email: "Email",
      password: "Password",
      passwordConfirm: "Confirm Password",
      forgotPass: "Forgot Password?",
      btnConnect: "Establish Connection",
      btnRegister: "Complete Registration",
      noAccount: "No account?",
      haveAccount: "Already a member?",
      registerNow: "Register Now",
      loginNow: "Login",
      backHome: "Home Page",
      loading: "Connecting..."
    }
  };

  const t = content[lang];

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] text-slate-200 selection:bg-emerald-500/30 p-4">
      
      {/* ARKA PLAN */}
      <div className="absolute top-[-20%] left-[-10%] h-[800px] w-[800px] rounded-full bg-emerald-900/10 blur-[150px]" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[800px] w-[800px] rounded-full bg-rose-900/10 blur-[150px]" />
      
      {/* ANA PANEL */}
      <div className="relative z-10 w-full max-w-[1000px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] shadow-2xl backdrop-blur-xl flex flex-col md:flex-row min-h-[600px]">
        
        {/* SOL GÖRSEL */}
        <div className="relative hidden md:flex w-1/2 flex-col items-center justify-center bg-gradient-to-br from-emerald-900/20 to-slate-900/50 p-12 text-center overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_70%)] animate-[pulse_4s_infinite]"></div>
          <div className="relative z-10 mb-8 transition-transform duration-700 group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="h-32 w-32 text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              <path d="M12 2v20"/>
            </svg>
          </div>
          <div className={`${fontMichroma.className} relative z-10`}>
             <h2 className="text-4xl mb-2 text-white">
                <span className="text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">BULL</span>
                <span className="text-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]">LINE</span>
             </h2>
             <p className="text-[10px] tracking-[0.5em] text-indigo-300 uppercase font-bold opacity-80">Trading Terminal</p>
          </div>
          <div className="mt-12 space-y-4 text-xs font-mono text-slate-500 relative z-10 text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></span>
              <span>Secure Connection Protocol</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></span>
              <span>Real-time Data Stream</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"></span>
              <span>Encrypted User Vault</span>
            </div>
          </div>
        </div>

        {/* SAĞ FORM */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-black/20 relative">
          
          <Link href={`/?lang=${lang}`} className="absolute top-6 right-6 text-xs text-slate-500 hover:text-white transition-colors flex items-center gap-2 group">
            <span>{t.backHome}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </Link>

          <div className="mb-8">
            <h3 className={`text-2xl font-bold text-white mb-2 ${fontMichroma.className}`}>
              {isLogin ? t.loginTitle : t.registerTitle}
            </h3>
            <p className="text-sm text-slate-400">
              {isLogin ? t.loginDesc : t.registerDesc}
            </p>
          </div>

          {/* --- FORM BAŞLANGICI --- */}
          <form className="space-y-4" onSubmit={handleAuth}>
            
            {/* HATA MESAJI KUTUSU */}
            {error && (
                <div className="mb-4 rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 flex items-center gap-2 animate-pulse">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-500"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                     <span className="text-xs font-bold text-rose-400">{error}</span>
                </div>
            )}

            {/* Kullanıcı Adı (Sadece Register'da) */}
            <div className={`transition-all duration-300 overflow-hidden ${isLogin ? 'h-0 opacity-0' : 'h-[76px] opacity-100'}`}>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">{t.username}</label>
              <div className="relative group">
                <input type="text" placeholder="TraderName" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all" />
                <div className="absolute right-4 top-3.5 text-emerald-500 opacity-0 group-focus-within:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">{t.email}</label>
              <div className="relative group">
                <input 
                    type="email" 
                    placeholder="admin@bulline.com" 
                    required={true}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all" 
                />
                 <div className="absolute right-4 top-3.5 text-emerald-500 opacity-0 group-focus-within:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                </div>
              </div>
            </div>

            {/* Şifre */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.password}</label>
                {isLogin && <a href="#" className="text-[10px] text-emerald-500 hover:text-emerald-400 hover:underline">{t.forgotPass}</a>}
              </div>
              <div className="relative group">
                <input 
                    type="password" 
                    placeholder="••••••••" 
                    required={true}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all" 
                />
                 <div className="absolute right-4 top-3.5 text-emerald-500 opacity-0 group-focus-within:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
              </div>
            </div>

            {/* Şifre Tekrar (Sadece Register'da) */}
            <div className={`transition-all duration-300 overflow-hidden ${isLogin ? 'h-0 opacity-0' : 'h-[76px] opacity-100'}`}>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">{t.passwordConfirm}</label>
              <div className="relative group">
                <input type="password" placeholder="••••••••" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all" />
                <div className="absolute right-4 top-3.5 text-emerald-500 opacity-0 group-focus-within:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
              </div>
            </div>

            {/* GİRİŞ BUTONU */}
            <button 
                type="submit"
                disabled={loading}
                className="group relative w-full h-12 overflow-hidden rounded-xl shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] active:scale-95 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-800 transition-all group-hover:brightness-110" />
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <div className="relative flex h-full w-full items-center justify-center gap-2">
                {loading ? (
                    <>
                        <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        <span className="text-sm font-bold tracking-widest text-white uppercase">{t.loading}</span>
                    </>
                ) : (
                    <>
                        <span className="text-sm font-bold tracking-widest text-white uppercase">
                        {isLogin ? t.btnConnect : t.btnRegister}
                        </span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/70 group-hover:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                    </>
                )}
              </div>
            </button>

          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              {isLogin ? t.noAccount : t.haveAccount}{" "}
              <button onClick={() => { setIsLogin(!isLogin); setError(""); }} className="text-emerald-400 font-bold hover:text-emerald-300 hover:underline transition-all ml-1">
                {isLogin ? t.registerNow : t.loginNow}
              </button>
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 border-t border-white/5 pt-6">
            <button className="h-10 w-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-white transition-all border border-white/5 hover:border-white/20">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z"/></svg>
            </button>
             <button className="h-10 w-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-white transition-all border border-white/5 hover:border-white/20">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-4 text-[10px] text-slate-600 font-mono">
        SECURE TRADING ENVIRONMENT v1.0
      </div>

    </div>
  );
}

// ANA BİLEŞEN
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020617] text-white flex items-center justify-center">Loading Interface...</div>}>
      <LoginForm />
    </Suspense>
  );
}