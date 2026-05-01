import React, { useState } from 'react';
import { useFirebaseData } from '../hooks/useFirebaseData';
import { useAuth } from '../contexts/AuthContext';
import { EXAM_DATA } from '../constants/exams';
import { PlusCircle, Target } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export function Tracker() {
  const { selectedExam, selectedDate } = useAuth();
  const { dailyData, addDailyQuestionLog } = useFirebaseData();
  
  const subjects = selectedExam ? EXAM_DATA[selectedExam].map(s => s.name) : [];
  
  const [subject, setSubject] = useState('');
  const [count, setCount] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (subjects.length > 0 && !subject) {
      setSubject(subjects[0]);
    }
  }, [subjects, subject]);

  const aggregatedStats = dailyData?.questionCounts || {};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!count || isNaN(Number(count))) return;
    setLoading(true);
    await addDailyQuestionLog(subject, Number(count));
    setCount('');
    setLoading(false);
  };

  const isToday = format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="glass-card p-10 rounded-4xl border border-slate-100 shadow-sm h-fit">
          <div className="flex items-center gap-4 mb-8">
             <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center">
                <PlusCircle className="w-6 h-6 text-brand-500" />
             </div>
             <div>
                <h3 className="text-xl font-bold font-display text-slate-900">{isToday ? "Bugünkü Çalışma" : `${format(selectedDate, 'dd MMM')} Kaydı`}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Hızlı Soru Girişi</p>
             </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
               <label className="text-[13px] font-bold text-slate-400 uppercase tracking-widest ml-1">Ders Seçimi</label>
               <select 
                 value={subject} 
                 onChange={(e) => setSubject(e.target.value)}
                 className="w-full border border-slate-100 rounded-2xl px-5 h-14 bg-slate-50/50 focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 outline-none transition-all font-semibold appearance-none"
               >
                 {subjects.map(s => <option key={s} value={s}>{s}</option>)}
               </select>
            </div>
            <div className="space-y-2">
               <label className="text-[13px] font-bold text-slate-400 uppercase tracking-widest ml-1">Çözülen Soru Sayısı</label>
               <input 
                 type="number"
                 placeholder="Örn: 40"
                 value={count}
                 onChange={(e) => setCount(e.target.value)}
                 className="w-full border border-slate-100 rounded-2xl px-5 h-14 bg-slate-50/50 focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 outline-none transition-all font-semibold"
                 required
                 min="1"
                 max="1000"
               />
            </div>
            <button 
              disabled={loading}
              type="submit" 
              className="w-full h-14 flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold transition-all disabled:opacity-50 shadow-xl shadow-slate-900/10"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <PlusCircle className="w-5 h-5"/>
                  <span>Havuza Ekle</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="glass-card border border-slate-100 rounded-4xl p-10 shadow-sm flex flex-col">
           <div className="flex justify-between items-center mb-8">
              <div>
                 <h3 className="text-xl font-bold font-display">Günlük Karnem</h3>
                 <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Ders Bazlı Dağılım</p>
              </div>
           </div>

           <div className="space-y-4 flex-1">
             {Object.entries(aggregatedStats).length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                   <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300 border border-slate-100">
                     <Target className="w-8 h-8" />
                   </div>
                   <p className="text-slate-400 font-bold">Veri Bekleniyor...</p>
                   <p className="text-xs text-slate-400 mt-1">Bugün henüz bir şey kaydetmiş görünmüyorsun.</p>
                </div>
             ) : (
                (Object.entries(aggregatedStats) as [string, number][])
                  .sort((a, b) => b[1] - a[1])
                  .map(([subj, total]) => (
                  <div key={subj} className="flex justify-between items-center p-5 hover:bg-slate-50/50 rounded-3xl transition-all border border-slate-50 group hover:border-slate-100 hover:shadow-sm">
                     <span className="font-bold text-slate-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {subj}
                     </span>
                     <div className="flex items-center gap-3">
                        <span className="text-2xl font-black text-slate-900">{total}</span>
                        <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-500 transition-colors">Soru</span>
                     </div>
                  </div>
                ))
             )}
           </div>
        </div>
      </div>
    </div>
  );
}