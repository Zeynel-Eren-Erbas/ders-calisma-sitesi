import React, { useState, useEffect } from 'react';
import { useFirebaseData } from '../hooks/useFirebaseData';
import { Play, Square, TimerReset, CalendarClock } from 'lucide-react';

export function Pomodoro() {
  const { addDailyPomodoro } = useFirebaseData();
  
  const [customInputValue, setCustomInputValue] = useState('25');
  const [selectedMinutes, setSelectedMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(selectedMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Log calculation for the progress ring
  const totalSeconds = selectedMinutes * 60;
  const progress = timeLeft / totalSeconds;
  const strokeDashoffset = 100 - (progress * 100);

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      logSession();
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const logSession = async () => {
     await addDailyPomodoro(selectedMinutes);
  };

  const toggleTimer = () => {
    const mins = parseInt(customInputValue, 10);
    if (!isNaN(mins) && mins > 0 && mins <= 300) {
      if (!isActive && selectedMinutes !== mins) {
        setSelectedMinutes(mins);
        setTimeLeft(mins * 60);
      }
      setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(selectedMinutes * 60);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isActive) return;
    const val = e.target.value;
    setCustomInputValue(val);
    const mins = parseInt(val, 10);
    if (!isNaN(mins) && mins > 0 && mins <= 300) {
      setSelectedMinutes(mins);
      setTimeLeft(mins * 60);
    }
  };

  const handlePresetClick = (mins: number) => {
    if (isActive) return;
    setCustomInputValue(mins.toString());
    setSelectedMinutes(mins);
    setTimeLeft(mins * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const formattedDate = currentDateTime.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const formattedTime = currentDateTime.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="flex flex-col items-center justify-start pt-6 h-full space-y-12">
      
      {/* Clock Widget */}
      <div className="glass-card rounded-[2.5rem] p-8 max-w-sm w-full flex items-center gap-6 shadow-xl shadow-brand-500/5 group hover:scale-[1.02] transition-transform">
        <div className="w-16 h-16 bg-brand-50 rounded-[1.5rem] flex items-center justify-center text-brand-500 group-hover:rotate-12 transition-transform">
          <CalendarClock className="w-8 h-8" />
        </div>
        <div>
          <div className="text-3xl font-black font-display text-slate-900 tracking-tight leading-none mb-2">{formattedTime}</div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{formattedDate}</div>
        </div>
      </div>

      {/* Main Timer Display */}
      <div className="relative">
        {/* Progress Circle (SVG) */}
        <div className="relative w-80 h-80 flex items-center justify-center">
           <svg className="absolute inset-0 w-full h-full -rotate-90">
             <circle
               cx="160"
               cy="160"
               r="150"
               className="stroke-slate-100 fill-none"
               strokeWidth="12"
             />
             <circle
               cx="160"
               cy="160"
               r="150"
               className="stroke-brand-500 fill-none transition-all duration-300"
               strokeWidth="12"
               strokeLinecap="round"
               strokeDasharray="942"
               strokeDashoffset={942 * (1 - progress)}
             />
           </svg>
           
           <div className="glass-card w-[280px] h-[280px] rounded-full flex flex-col items-center justify-center shadow-inner relative z-10">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Geri Sayım</div>
              <div className="text-6xl font-black font-display text-slate-900 tracking-tighter">
                {formatTime(timeLeft)}
              </div>
              <div className="flex gap-2 mt-6">
                <button 
                  onClick={toggleTimer} 
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-lg active:scale-90 ${
                    isActive ? 'bg-amber-100 text-amber-600 shadow-amber-200/50' : 'bg-brand-500 text-white shadow-brand-500/30'
                  }`}
                >
                  {isActive ? <Square className="w-6 h-6"/> : <Play className="w-6 h-6 fill-current ml-1"/>}
                </button>
                <button 
                  onClick={resetTimer} 
                  className="w-14 h-14 bg-white border border-slate-200 text-slate-400 hover:text-slate-900 rounded-2xl flex items-center justify-center transition-all hover:bg-slate-50 active:scale-90"
                >
                  <TimerReset className="w-6 h-6"/>
                </button>
              </div>
           </div>
        </div>
      </div>

      {/* Configuration Zone */}
      <div className="glass-card rounded-[3rem] p-10 max-w-lg w-full flex flex-col items-center shadow-lg border border-slate-100">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8">Zaman Ayarları</h3>
        
        <div className="flex flex-col items-center mb-8 w-full gap-6">
          <div className="flex items-center gap-4 bg-slate-50 p-2 pl-6 rounded-3xl border border-slate-100 focus-within:border-brand-500 transition-colors">
             <input 
               type="number"
               disabled={isActive}
               value={customInputValue}
               onChange={handleInputChange}
               className="w-20 bg-transparent text-slate-900 text-3xl font-black font-display text-center outline-none disabled:opacity-50"
               min="1"
               max="300"
             />
             <div className="h-10 w-[1px] bg-slate-200"></div>
             <span className="text-xs font-black uppercase tracking-widest text-slate-500 pr-4">Dakika Odak</span>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {[15, 25, 45, 60, 90].map(mins => (
              <button
                key={mins}
                disabled={isActive}
                onClick={() => handlePresetClick(mins)}
                className={`px-6 py-3 font-bold text-xs rounded-2xl transition-all border ${
                  selectedMinutes === mins
                    ? 'bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10'
                    : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300 hover:text-slate-600'
                } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {mins} dk
              </button>
            ))}
          </div>
        </div>
        
        <div className="text-[11px] font-bold text-slate-400 italic text-center max-w-[280px]">
          "En büyük zafer, nefsi yenmektir." 
          <span className="block mt-1 opacity-50 not-italic uppercase tracking-widest text-[9px]">— Aristoteles</span>
        </div>
      </div>
    </div>
  );
}