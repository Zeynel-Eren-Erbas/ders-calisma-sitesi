import React from 'react';
import { useFirebaseData } from '../hooks/useFirebaseData';
import { useAuth } from '../contexts/AuthContext';
import { EXAM_DATA } from '../constants/exams';
import { CheckCircle2, Circle } from 'lucide-react';

export function Topics() {
  const { selectedExam } = useAuth();
  const { allTopics, dailyData, markTopicCompletedOnDate } = useFirebaseData();

  if (!selectedExam) return null;

  const currentExamData = EXAM_DATA[selectedExam];
  const allStaticTopics = currentExamData.flatMap(s => s.topics);

  const handleToggle = async (topicId: string, subject: string, grade: number) => {
    const existing = allTopics.find(t => t.topicId === topicId);
    await markTopicCompletedOnDate(topicId, subject, grade, existing?.completed || false);
  };

  const finishedOnSelectedDate = dailyData?.completedTopicIds || [];

  return (
    <div className="space-y-12 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {currentExamData.map(subjectGroup => {
          const completedInGroup = subjectGroup.topics.filter(t => 
            allTopics.find(at => at.topicId === t.id)?.completed
          ).length;
          const groupPct = Math.round((completedInGroup / subjectGroup.topics.length) * 100);

          return (
            <div key={subjectGroup.name} className="glass-card rounded-[2.5rem] p-8 lg:p-10 flex flex-col relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full opacity-0 group-hover:opacity-20 -mr-16 -mt-16 transition-opacity blur-3xl"></div>
               
               <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-xl font-bold font-display text-slate-900">{subjectGroup.name}</h3>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{subjectGroup.topics.length} Konu</p>
                  </div>
                  <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 font-black text-xs text-brand-600">
                    %{groupPct}
                  </div>
               </div>

               <div className="space-y-3 flex-1">
                 {subjectGroup.topics.map(topic => {
                   const isCompletedGlobally = allTopics.find(t => t.topicId === topic.id)?.completed || false;
                   const isFinishedToday = finishedOnSelectedDate.includes(topic.id);
                   
                   return (
                     <div 
                       key={topic.id}
                       onClick={() => handleToggle(topic.id, subjectGroup.name, topic.grade)}
                       className={`flex items-center gap-4 p-4 rounded-3xl cursor-pointer transition-all border group/item ${
                         isFinishedToday
                           ? 'bg-brand-50 border-brand-200 shadow-lg shadow-brand-500/10'
                           : isCompletedGlobally 
                             ? 'bg-slate-50 border-slate-50 opacity-60' 
                             : 'bg-white border-slate-100 hover:border-brand-200 hover:bg-brand-50/20'
                       }`}
                     >
                       <div className="shrink-0 relative">
                        {isCompletedGlobally ? (
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isFinishedToday ? 'bg-brand-500' : 'bg-emerald-500'}`}>
                             <CheckCircle2 className="w-5 h-5 text-white shadow-sm"/>
                          </div>
                        ) : (
                          <Circle className="w-8 h-8 text-slate-200 group-hover/item:text-brand-500 transition-colors" />
                        )}
                        {isFinishedToday && (
                          <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
                          </span>
                        )}
                       </div>

                       <div className="flex-1 min-w-0">
                         <div className={`text-[15px] font-bold truncate ${isCompletedGlobally && !isFinishedToday ? 'text-slate-400 line-through' : 'text-slate-700 font-semibold'}`}>
                           {topic.title}
                         </div>
                         <div className="flex items-center gap-2 mt-0.5">
                            <span className={`text-[10px] uppercase font-black tracking-widest ${isCompletedGlobally ? 'text-emerald-500' : 'text-slate-400'}`}>
                              {topic.grade > 12 ? 'GENEL' : `${topic.grade}. SINIF`}
                            </span>
                            {isFinishedToday && (
                               <span className="text-[10px] font-black text-brand-500 bg-brand-100/50 px-2 rounded-md">YENİ TAMAMLANDI</span>
                            )}
                         </div>
                       </div>
                     </div>
                   );
                 })}
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
