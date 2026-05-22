import React, { useEffect, useState } from 'react';
import { Calendar, Sparkles, CheckCircle, BrainCircuit } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(12);
  const [currentTask, setCurrentTask] = useState('전공 우선 배치 분석');

  // Increment progress and switch tasks
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) {
          clearInterval(interval);
          return 98;
        }
        
        const next = prev + Math.floor(Math.random() * 8) + 6;
        const boundedNext = next > 98 ? 98 : next;
        
        // Dynamically shift tasks based on current progress
        if (boundedNext < 40) {
          setCurrentTask('전공 우선 배치 분석');
        } else if (boundedNext < 75) {
          setCurrentTask('공강 시간 요일 최적화');
        } else {
          setCurrentTask('건물 이동 동선 계산 및 배정');
        }

        return boundedNext;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Wait 250ms at 98% then trigger complete
  useEffect(() => {
    if (progress === 98) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-100 p-8 shadow-2xl relative overflow-hidden text-center space-y-7">
        
        {/* Glow ornament */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

        {/* Dynamic spinning icon with pulse halos */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600 relative">
          <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-ping opacity-25"></div>
          <BrainCircuit className="h-10 w-10 animate-pulse text-blue-600" />
        </div>

        {/* Text Area */}
        <div className="space-y-2">
          <h2 className="text-xl font-black text-gray-900 tracking-tight sm:text-2xl">AI 시간표 생성 중...</h2>
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
            입력해주신 학과 필수 요건 및 라이프스타일 조건을 바탕으로 최적의 시간표 세트를 구성하고 있습니다. 잠시만 기다려 주세요.
          </p>
        </div>

        {/* Progress bar area */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-gray-500 px-1">
            <span className="text-blue-600 animate-pulse flex items-center gap-1">
              <span className="block h-1.5 w-1.5 rounded-full bg-blue-600"></span>
              {currentTask}
            </span>
            <span className="font-mono text-gray-800 text-sm font-black">{progress}%</span>
          </div>
          
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-150 ease-out shadow-xs"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <p className="text-[10px] text-gray-400 text-left px-0.5">최적화 엔진 점검 항목: 가든 플로우 가동 중 98% 완료</p>
        </div>

        {/* Floating process badges */}
        <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-2 justify-center">
          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold border transition ${
            progress >= 12 
              ? 'bg-blue-50 text-blue-700 border-blue-100 shadow-3xs' 
              : 'bg-gray-50 text-gray-400 border-gray-100'
          }`}>
            전공 우선 배치 분석
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold border transition ${
            progress >= 40 
              ? 'bg-amber-50 text-amber-700 border-amber-100 shadow-3xs' 
              : 'bg-gray-50 text-gray-400 border-gray-100'
          }`}>
            공강 시간 최적화
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold border transition ${
            progress >= 75 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-100 shadow-3xs' 
              : 'bg-gray-50 text-gray-400 border-gray-100'
          }`}>
            이동 동선 계산
          </span>
        </div>

      </div>
    </div>
  );
}
