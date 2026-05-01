import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap } from 'lucide-react';
import { ExamType } from '../constants/exams';

export function ExamSelection() {
  const { saveExam } = useAuth();

  const exams: { id: ExamType; name: string; description: string; emoji: string; color: string }[] = [
    { id: 'LGS', name: 'LGS', description: 'Liseye Geçiş Sistemi', emoji: '🏫', color: 'bg-brand-500' },
    { id: 'YKS', name: 'YKS', description: 'Yükseköğretim Kurumları Sınavı', emoji: '🎓', color: 'bg-indigo-500' },
    { id: 'DGS', name: 'DGS', description: 'Dikey Geçiş Sınavı', emoji: '📐', color: 'bg-emerald-500' },
    { id: 'KPSS', name: 'KPSS', description: 'Kamu Personeli Seçme Sınavı', emoji: '🏛️', color: 'bg-amber-500' },
  ];

  const handleExamSelect = async (examId: ExamType) => {
    await saveExam(examId);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
         <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-500/5 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-4xl w-full">
        <div className="w-16 h-16 bg-brand-500 rounded-[1.5rem] flex items-center justify-center mb-10 shadow-[0_12px_24px_rgb(59,102,255,0.3)] rotate-3">
          <GraduationCap className="w-8 h-8 text-white -rotate-3" />
        </div>
        
        <h1 className="text-4xl lg:text-5xl font-black font-display text-slate-900 mb-4 tracking-tight">Kariyer <span className="text-brand-500">Hedefin</span> Nedir?</h1>
        <p className="text-slate-500 mb-12 max-w-lg text-lg font-medium leading-relaxed">
          Sana özel hazırlanan müfredat ve çalışma araçlarıyla başarıya giden yolda ilk adımını at.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {exams.map((exam) => (
            <button
              key={exam.id}
              onClick={() => handleExamSelect(exam.id)}
              className="glass-card hover:bg-white border-2 border-transparent hover:border-brand-500 p-8 rounded-[2.5rem] text-left transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 translate-x-8 -translate-y-8 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50"></div>
              
              <div className={`w-14 h-14 ${exam.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform relative z-10`}>
                 {exam.emoji}
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black font-display text-slate-900 mb-1 group-hover:text-brand-500 transition-colors uppercase tracking-tight">{exam.name}</h3>
                <p className="text-sm text-slate-500 font-medium">{exam.description}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-16 text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Güvenli veri saklama için Firebase altyapısı aktiftir.</p>
      </div>
    </div>
  );
}
