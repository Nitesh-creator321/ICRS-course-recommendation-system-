import { CheckCircle, Lock, PlayCircle, BookOpen } from 'lucide-react';
import client from '../api/client';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Roadmap({ curriculum, enrollment, onUpdate }) {
  const { id: courseId } = useParams();
  const currentProgressIndex = enrollment ? Math.max(0, enrollment.progressIndex === -1 ? 0 : enrollment.progressIndex) : -1;
  const isEnrolled = !!enrollment;
  const [loadingNode, setLoadingNode] = useState(null);

  const handleMarkComplete = async (nodeIndex) => {
    if (!enrollment || loadingNode !== null) return;
    try {
      setLoadingNode(nodeIndex);
      const { data } = await client.post(`/enrollments/${courseId}/complete-module`, { 
        nodeIndex 
      });
      if (onUpdate) onUpdate(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingNode(null);
    }
  };

  return (
    <div className="relative pl-6 md:pl-10 lg:pl-12 py-8">
      {/* Absolute tracking line */}
      <div className="absolute top-0 bottom-0 left-9 md:left-[3.25rem] lg:left-[3.75rem] w-1 bg-slate-100 rounded-full"></div>
      
      {/* Active progress line up to the current unlocked index */}
      {isEnrolled && (currentProgressIndex > 0 || enrollment.status === 'Completed') && (
        <div 
          className="absolute top-0 left-9 md:left-[3.25rem] lg:left-[3.75rem] w-1 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)] transition-all duration-1000"
          style={{ height: `${enrollment.status === 'Completed' ? 100 : (currentProgressIndex / curriculum.length) * 100}%` }}
        ></div>
      )}

      <div className="space-y-12 relative z-10 w-full">
        {curriculum.map((node, index) => {
          const courseCompleted = isEnrolled && enrollment.status === 'Completed';
          const isCompleted = isEnrolled && (courseCompleted || index < currentProgressIndex);
          const isUnlocked = isEnrolled && (courseCompleted || index <= currentProgressIndex);
          const isCurrent = isEnrolled && !courseCompleted && index === currentProgressIndex;
          
          let nodeStatusColor = "border-slate-300 bg-white";
          let iconColor = "text-slate-400";
          let moduleTitleColor = "text-slate-500";
          let cardBg = "bg-white border-slate-200/50 grayscale-[50%] opacity-70";
          
          if (isCompleted) {
            nodeStatusColor = "border-emerald-500 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]";
            iconColor = "text-white";
            moduleTitleColor = "text-slate-900 line-through decoration-emerald-500/30";
            cardBg = "bg-slate-50 border-emerald-200/50 shadow-sm";
          } else if (isCurrent) {
            nodeStatusColor = "border-emerald-500 bg-emerald-50 shadow-[0_0_15px_rgba(16,185,129,0.5)]";
            iconColor = "text-emerald-500 animate-pulse";
            moduleTitleColor = "text-emerald-700 drop-shadow-sm";
            cardBg = "bg-white border-emerald-400/40 shadow-xl shadow-emerald-500/10 scale-[1.02] -translate-y-1 transition-all duration-300 ring-1 ring-emerald-500/20";
          } else if (isUnlocked) {
            nodeStatusColor = "border-slate-300 bg-slate-50";
            iconColor = "text-slate-400";
            moduleTitleColor = "text-slate-800";
            cardBg = "bg-white border-slate-200 shadow-sm";
          }

          return (
            <div key={index} className="relative group w-full pr-4 md:pr-0">
              
              {/* Connector Node */}
              <div className={`absolute -left-[2.8rem] md:-left-[3.4rem] lg:-left-[3.9rem] top-6 w-10 h-10 rounded-full border-[3px] flex items-center justify-center transition-all duration-500 z-10 box-border pointer-events-none ${nodeStatusColor}`}>
                {isCompleted ? <CheckCircle className={`w-5 h-5 ${iconColor}`} /> : 
                 isUnlocked ? <PlayCircle className={`w-5 h-5 ${iconColor}`} fill="currentColor" fillOpacity="0.2" /> : 
                 <Lock className={`w-4 h-4 ${iconColor}`} />}
                
                {isCurrent && (
                   <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
                )}
              </div>

              {/* Module Content Card */}
              <div className={`ml-8 md:ml-12 p-6 md:p-8 rounded-2xl border transition-all duration-500 ${cardBg} w-full md:w-11/12 lg:w-4/5 ml-auto overflow-hidden`}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 w-full">
                  <div className="flex-1 w-full max-w-full">
                    <p className={`text-xs uppercase tracking-widest font-extrabold mb-2 ${isCurrent ? 'text-emerald-500' : 'text-slate-400'}`}>
                      Module {index + 1}
                    </p>
                    <h4 className={`text-xl md:text-2xl font-extrabold mb-3 line-clamp-2 md:line-clamp-none ${moduleTitleColor}`}>
                      {node.title}
                    </h4>
                    <p className={`text-sm md:text-base font-medium leading-relaxed drop-shadow-sm line-clamp-3 md:line-clamp-none break-words ${isUnlocked ? 'text-slate-600' : 'text-slate-400'}`}>
                      {node.description}
                    </p>
                    
                    {/* Module Tags */}
                    {isUnlocked && (
                       <div className="flex flex-wrap items-center gap-3 mt-5">
                         <span className="text-xs font-bold text-slate-500 bg-slate-100 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200">
                           <BookOpen className="w-3.5 h-3.5" /> Foundational Protocol
                         </span>
                       </div>
                    )}
                  </div>
                  
                  {isCurrent && (
                     <div className="md:self-center shrink-0 w-full md:w-auto mt-4 md:mt-0">
                       <button 
                        onClick={() => handleMarkComplete(index)}
                        disabled={loadingNode !== null}
                        className="w-full md:w-auto px-6 py-3 md:py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider transition-all shadow-[0_5px_15px_rgba(16,185,129,0.3)] hover:shadow-lg disabled:opacity-50 active:scale-95 disabled:active:scale-100 min-w-[200px]"
                       >
                         {loadingNode === index ? 'Validating...' : 'Mark Module Complete'}
                       </button>
                     </div>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
