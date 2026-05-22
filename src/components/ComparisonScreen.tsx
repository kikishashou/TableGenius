import React, { useState } from 'react';
import { TimetableCandidate, AppScreen } from '../types';
import { MOCK_CANDIDATES } from '../mockData';
import { CheckCircle2, ChevronRight, Scale, Milestone, Sparkles, Award } from 'lucide-react';

interface ComparisonScreenProps {
  onSelectCandidate: (candidate: TimetableCandidate) => void;
  setScreen: (screen: AppScreen) => void;
}

export default function ComparisonScreen({ onSelectCandidate, setScreen }: ComparisonScreenProps) {
  const [activeSelect, setActiveSelect] = useState<string>('A');

  const handleConfirm = (candidate: TimetableCandidate) => {
    setActiveSelect(candidate.id);
    onSelectCandidate(candidate);
    
    // Smooth scroll or transition back to results
    setTimeout(() => {
      setScreen('result');
    }, 300);
  };

  return (
    <div className="bg-gray-50/50 min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="mb-8 border-b border-gray-200 pb-5">
          <div className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-blue-600" />
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">후보 시간표 비교</h1>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            AI가 분석한 최적의 시간표 후보 3개 수치를 나란히 비교해보고 나에게 정비례하는 맞춤형 계획안을 선택하세요.
          </p>
        </div>

        {/* 3 Columns Comparison */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch" id="comparison-view-grid">
          
          {MOCK_CANDIDATES.map((cand) => {
            const isAIRecommend = cand.id === 'B'; // Candidate B is the special AI recommended high credit
            const isCurrentActive = activeSelect === cand.id;

            return (
              <div 
                key={cand.id}
                className={`relative rounded-2xl bg-white p-6 transition-all duration-300 flex flex-col justify-between border-2 ${
                  isAIRecommend 
                    ? 'border-blue-600 ring-4 ring-blue-50 shadow-md shadow-blue-100/55 scale-102 z-10' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-xs'
                }`}
              >
                {/* Special Ribbon Highlight */}
                {isAIRecommend && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-[10px] font-black tracking-widest text-white uppercase flex items-center gap-1 shadow-md">
                    <Sparkles className="h-3 w-3 fill-white" />
                    AI 추천 후보
                  </div>
                )}

                {/* Card Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-gray-400 font-mono tracking-wider">CANDIDATE {cand.id}</span>
                    <span className={`inline-flex items-center rounded-lg px-2 py-0.5 text-[10px] font-bold border ${cand.tagColor}`}>
                      {cand.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-gray-900 leading-none">{cand.name}</h3>
                  <p className="mt-1.5 text-xs text-gray-500 font-medium">{cand.subtitle}</p>

                  {/* Horizontal pill badges */}
                  <div className="mt-3.5 flex flex-wrap gap-1">
                    {cand.badges.map((badge, idx) => (
                      <span key={idx} className="rounded-md bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 text-[10px] font-bold">
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Detail list rows */}
                  <div className="mt-6 border-t border-gray-100 pt-5 space-y-4">
                    
                    {/* Credits */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">총 이수학점</span>
                      <span className="text-xs font-bold text-gray-800">{cand.totalCredits}학점</span>
                    </div>

                    {/* Free day */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">공강 요일</span>
                      <span className="text-xs font-bold text-gray-800 bg-gray-100 px-2 py-0.5 rounded">{cand.freeDays}</span>
                    </div>

                    {/* Major counts */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">전공 과목 수</span>
                      <span className="text-xs font-bold text-gray-800">{cand.majorCount}과목</span>
                    </div>

                    {/* Morning Class */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-medium">오전 수업 주간 유무</span>
                      <span className={`text-xs font-bold ${
                        cand.morningClassStatus.includes('없음') ? 'text-emerald-600' : 
                        cand.morningClassStatus.includes('많음') ? 'text-amber-600' : 'text-gray-800'
                      }`}>
                        {cand.morningClassStatus}
                      </span>
                    </div>

                    {/* AI Score */}
                    <div className="flex items-center justify-between border-t border-dotted border-gray-100 pt-3.5">
                      <span className="text-xs text-gray-400 font-medium">종합 적합 지수</span>
                      <span className="text-sm font-black text-blue-600 font-mono">{cand.score}점</span>
                    </div>

                  </div>
                </div>

                {/* Call To Action Buttons */}
                <div className="mt-8 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleConfirm(cand)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3.5 text-xs font-bold transition duration-200 ${
                      isAIRecommend
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200 hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {isCurrentActive && <CheckCircle2 className="h-4 w-4 fill-white text-emerald-400" />}
                    <span>이 시간표로 확정하기</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>

              </div>
            );
          })}

        </div>

        {/* Informative helper box */}
        <div className="mt-10 rounded-2xl bg-amber-50 border border-amber-200 p-5 max-w-2xl mx-auto text-center">
          <p className="text-xs text-amber-800 font-black flex items-center justify-center gap-1">
            <Milestone className="h-4 w-4" />
            시간표 확정 후 안내:
          </p>
          <p className="mt-1 text-[11px] text-amber-700 leading-relaxed font-semibold">
            특정 후보의 "이 시간표로 확정하기"를 누르시면 상단 <strong>[Recommendation (추천 시간표)]</strong> 윈도우로 자동 이송되어, 과목별 실제 주간 교시 배치 및 오프라인 강의동 지도를 실시간으로 관찰하실 수 있습니다.
          </p>
        </div>

      </div>
    </div>
  );
}
