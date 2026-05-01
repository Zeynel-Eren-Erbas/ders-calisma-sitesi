import React from 'react';
import { AreaChart, CheckSquare, Clock, GraduationCap, LogOut, LogIn, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// Navigasyon menüsü için statik veri
const navItems = [
  { id: 'dashboard', label: 'Özet Panel', icon: AreaChart },
  { id: 'tracker', label: 'Soru Takibi', icon: AreaChart },
  { id: 'topics', label: 'Konu İlerleme', icon: CheckSquare },
  { id: 'pomodoro', label: 'Pomodoro', icon: Clock },
];

export function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const { user, signIn, logOut, selectedExam, saveExam, selectedDate, setSelectedDate } = useAuth();

  return (
    <div className="flex h-screen w-full bg-[#F8FAFC] font-sans overflow-hidden text-slate-900">
      {/* Yan Menü (Sidebar) */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col p-6 hidden lg:flex shrink-0">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-slate-900 tracking-tight">{selectedExam || 'YKS'} <span className="text-brand-500">Pro</span></h1>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Öğrenci Paneli</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 p-3.5 rounded-2xl transition-all duration-200 cursor-pointer text-[15px] font-medium group
                  ${isActive 
                    ? 'sidebar-item-active' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
              >
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-900'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4 pt-6">
          {user ? (
            <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
               <div className="flex items-center gap-3 mb-4">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profil" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold">
                      {user.displayName?.charAt(0) || user.email?.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{user.displayName || "Öğrenci"}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-2">
                 <button 
                   onClick={() => saveExam(null)}
                   className="flex items-center justify-center p-2.5 bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-wider"
                 >
                   Değiştir
                 </button>
                 <button 
                   onClick={logOut}
                   className="flex items-center justify-center p-2.5 bg-white hover:bg-red-50 text-red-500 border border-slate-200 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-wider"
                 >
                   Çıkış
                 </button>
               </div>
            </div>
          ) : (
             <button onClick={signIn} className="w-full h-12 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl transition-all shadow-lg shadow-brand-500/20 font-bold text-sm">
               <LogIn className="w-4 h-4" /> Giriş Yap
             </button>
          )}
        </div>
      </aside>

      {/* Ana İçerik Alanı */}
      <main className="flex-1 flex flex-col overflow-y-auto overflow-hidden relative">
        {/* Üst Bar */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <div className="lg:hidden w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 mr-2">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-slate-900 leading-tight">
                {navItems.find(i => i.id === activeTab)?.label}
              </h2>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-semibold text-slate-400">
                <span>Ana Sayfa</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-slate-600 font-bold">{navItems.find(i => i.id === activeTab)?.label}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <DatePicker
                selected={selectedDate}
                onChange={(date) => date && setSelectedDate(date)}
                dateFormat="dd MMMM yyyy"
                locale={tr}
                customInput={
                  <button className="flex items-center gap-3 px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl text-[14px] font-bold transition-all text-slate-700 shadow-sm">
                    <CalendarIcon className="w-4.5 h-4.5 text-brand-500" />
                    <span>{format(selectedDate, 'dd MMMM yyyy', { locale: tr })}</span>
                  </button>
                }
              />
            </div>
          </div>
        </header>

        {/* Mobil Alt Navigasyon (Yeni Tasarım) */}
        <nav className="lg:hidden fixed bottom-6 left-6 right-6 h-16 glass-card rounded-3xl flex items-center justify-around px-2 z-50">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300
                  ${isActive ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/40' : 'text-slate-400 hover:text-slate-900'}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                {isActive && <span className="absolute -bottom-1 w-1 h-1 bg-white rounded-full"></span>}
              </button>
            );
          })}
        </nav>

        {/* Sayfa İçeriği */}
        <div className="p-6 lg:p-10 pb-32 lg:pb-10 flex-1 overflow-y-auto">
          {!user ? (
             <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-12">
                <div className="w-24 h-24 bg-brand-50 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl shadow-brand-500/5 rotate-6">
                   <div className="w-16 h-16 bg-brand-500 rounded-[2rem] flex items-center justify-center shadow-lg shadow-brand-500/20 -rotate-6">
                      <GraduationCap className="w-8 h-8 text-white" />
                   </div>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold font-display text-slate-900 mb-4 tracking-tight">Kişisel Başarı Asistanın</h2>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed">
                  LGS ve YKS maratonunda en iyi yardımcın burada. İlerlemeni kaydet, planlarını yönet ve hayallerine bir adım daha yaklaş.
                </p>
                <button 
                  onClick={signIn} 
                  className="px-10 h-14 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-bold transition-all shadow-[0_12px_24px_rgb(59,102,255,0.3)] flex items-center gap-3 text-lg"
                >
                  <LogIn className="w-6 h-6"/> Google ile Başla
                </button>
                <p className="mt-6 text-sm text-slate-400 font-medium italic">Saniyeler içinde kayıt ol, hemen çalışmaya başla.</p>
             </div>
          ) : (
            children
          )}
        </div>
      </main>
    </div>
  );
}
