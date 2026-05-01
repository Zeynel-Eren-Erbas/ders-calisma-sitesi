import React from 'react';
import { useFirebaseData } from '../hooks/useFirebaseData';
import { useAuth } from '../contexts/AuthContext';
import { EXAM_DATA } from '../constants/exams';
import { Target, Zap, BookOpen, Clock as ClockIcon, Award, ArrowRight } from 'lucide-react';

export function Dashboard({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { selectedExam, selectedDate } = useAuth();
  const { dailyData, allTopics, loading } = useFirebaseData();

  if (!selectedExam) return null;

  const currentExamData = EXAM_DATA[selectedExam];
  const totalTopicsInExam = currentExamData.reduce((acc, subj) => acc + subj.topics.length, 0);

  const stats = dailyData || {
    questionCounts: {},
    pomodoroMinutes: 0,
    completedTopicIds: []
  };

  const questionCounts = stats.questionCounts || {};
  const todayQuestions = (Object.values(questionCounts) as number[]).reduce((sum, count) => sum + count, 0);
  const dailyPomodoroCount = Math.floor((stats.pomodoroMinutes || 0) / 25);
  const completedTopicsToday = (stats.completedTopicIds || []).length;

  const totalCompletedGlobally = allTopics.filter(t => t.completed).length;
  const completionPercentage = Math.round((totalCompletedGlobally / totalTopicsInExam) * 100) || 0;

  const aggregatedStats = questionCounts as Record<string, number>;

  return (
    <div className={`flex flex-col h-full transition-all duration-500 ${loading ? 'opacity-50 blur-sm pointer-events-none' : 'opacity-100 blur-0'}`}>
      {/* Welcome Section */}
      <section className="mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold font-display text-slate-900 tracking-tight">
              Selam, <span className="text-brand-500">Hedeflerine Odaklan!</span>
            </h2>
            <p className="mt-2 text-slate-500 font-medium">
              Bugün {selectedExam} hazırlığında neler yaptın? İşte senin günlük özetin.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-4 group">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                   <Target className="w-5 h-5 text-brand-500" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Genel İlerleme</p>
                   <div className="flex items-center gap-2">
                      <div className="text-xl font-bold text-slate-900 leading-none">%{completionPercentage}</div>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full transition-all duration-1000" style={{ width: `${completionPercentage}%` }}></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-150 transition-transform duration-700">
             <Zap className="w-24 h-24 text-slate-900" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm ring-4 ring-amber-50/50">
               <Zap className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Toplam Soru</p>
            <h3 className="text-4xl font-bold font-display text-slate-900">{(todayQuestions as number)}</h3>
            <p className={`mt-3 text-sm font-bold flex items-center gap-1.5 ${todayQuestions > 0 ? 'text-emerald-500' : 'text-slate-400'}`}>
              {todayQuestions > 0 ? "🔥 Harika Bir Tempo!" : "Henüz soru çözülmedi"}
            </p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-b-4 border-b-brand-500/20">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-150 transition-transform duration-700">
             <ClockIcon className="w-24 h-24 text-brand-500" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm ring-4 ring-brand-50/50">
               <ClockIcon className="w-6 h-6 text-brand-500" />
            </div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Odaklanma</p>
            <h3 className="text-4xl font-bold font-display text-slate-900">{dailyPomodoroCount} Seans</h3>
            <p className="mt-3 text-sm font-bold text-brand-500 flex items-center gap-1.5">
               {Math.floor(stats.pomodoroMinutes / 60)} saat {stats.pomodoroMinutes % 60} dakika
            </p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-150 transition-transform duration-700">
             <BookOpen className="w-24 h-24 text-slate-900" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm ring-4 ring-indigo-50/50">
               <BookOpen className="w-6 h-6 text-indigo-500" />
            </div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Tamamlanan Konu</p>
            <h3 className="text-4xl font-bold font-display text-slate-900">{completedTopicsToday}</h3>
            <p className={`mt-3 text-sm font-bold flex items-center gap-1.5 ${completedTopicsToday > 0 ? 'text-indigo-500' : 'text-slate-400'}`}>
              {completedTopicsToday > 0 ? "✨ Hedefler Tamam!" : "Planlarını Gerçekleştir"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        {/* Weekly Stats or Daily Breakdown */}
        <div className="lg:col-span-2 glass-card rounded-4xl p-8 lg:p-10 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold font-display text-slate-900">Günlük Ders Analizi</h3>
              <p className="text-sm text-slate-400 font-semibold mt-1">Derslere göre çözdüğün soru dağılımı</p>
            </div>
            <button onClick={() => setActiveTab('tracker')} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors group">
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-brand-500 " />
            </button>
          </div>

          <div className="space-y-6 flex-1">
              {Object.entries(aggregatedStats).length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-center py-12">
                   <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300">
                     <Award className="w-8 h-8" />
                   </div>
                   <p className="text-slate-400 font-bold">Henüz bugünün verisi hazır değil!</p>
                   <p className="text-xs text-slate-400 mt-1">Soru takibi kısmından ilk girişini yapabilirsin.</p>
                 </div>
              ) : (
                 (Object.entries(aggregatedStats) as [string, number][])
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([subject, count], index) => {
                    const values = Object.values(aggregatedStats) as number[];
                    const max = Math.max(...values);
                    const pct = Math.round((count / max) * 100);
                    return (
                      <div key={subject} className="group">
                        <div className="flex justify-between items-end mb-2.5">
                          <div className="flex items-center gap-3">
                             <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-500 transition-colors">0{index + 1}</span>
                             <span className="text-[15px] font-bold text-slate-700">{subject}</span>
                          </div>
                          <span className="text-[15px] font-black text-brand-500">{count} <span className="text-[10px] text-slate-400 uppercase tracking-widest ml-1 font-bold">Soru</span></span>
                        </div>
                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="bg-brand-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_12px_rgb(59,102,255,0.4)]" 
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })
              )}
          </div>
          
          <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Sistem Aktif</span>
            </div>
            <div className="flex gap-2">
               <div className="px-3 py-1 bg-brand-50 text-brand-500 border border-brand-100 rounded-lg text-[9px] font-bold uppercase tracking-widest">Premium Log</div>
               <div className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg text-[9px] font-bold uppercase tracking-widest">Live Sync</div>
            </div>
          </div>
        </div>

        {/* CTA Side Section */}
        <div className="lg:col-span-1 space-y-8">
           {/* Pomodoro Action */}
           <div className="bg-slate-900 rounded-4xl p-10 flex flex-col items-center justify-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,102,255,0.2),transparent)]"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 rotate-12 shadow-2xl ring-1 ring-slate-700">
                   <ClockIcon className="w-10 h-10 text-brand-400 -rotate-12" />
                </div>
                <h4 className="text-2xl font-bold font-display mb-3 text-center">Odaklanma Vakti</h4>
                <p className="text-center text-slate-400 mb-8 text-sm leading-relaxed max-w-[200px]">
                  Sıradaki 25 dakikalık seansın için her şey hazır.
                </p>
                <button 
                  onClick={() => setActiveTab('pomodoro')} 
                  className="w-full h-14 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-bold transition-all shadow-[0_12px_24px_rgb(59,102,255,0.3)] active:scale-95"
                >
                  Ders Başlat
                </button>
              </div>
           </div>

           {/* Quick Tip */}
           <div className="glass-card rounded-[2.5rem] p-8 border-dashed border-2 border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-amber-600" />
                 </div>
                 <span className="text-xs font-black uppercase tracking-widest text-slate-500">Günün İpucu</span>
              </div>
              <p className="text-slate-600 text-sm italic leading-relaxed">
                "Zeka ve çalışkanlık harika şeylerdir, ancak disiplin hepsinin önündedir."
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}