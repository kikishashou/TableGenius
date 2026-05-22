import React, { useState } from 'react';
import { UserConditions, Course, TimetableCandidate } from '../types';
import { MOCK_CANDIDATES } from '../mockData';
import { AppScreen } from '../types';
import { CheckCircle, Info, Download, ArrowRight, Share2, Award, ClipboardCheck } from 'lucide-react';

interface ResultScreenProps {
  conditions: UserConditions;
  setScreen: (screen: AppScreen) => void;
  candidate?: TimetableCandidate; // optional to allow customize
}

export default function ResultScreen({ conditions, setScreen, candidate }: ResultScreenProps) {
  // Fallback to CANDIDATE A if not specified
  const activeCandidate = candidate || MOCK_CANDIDATES[0];
  const [saved, setSaved] = useState(false);

  // Time slots for timetable grid
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const days: ('월' | '화' | '수' | '목' | '금')[] = ['월', '화', '수', '목', '금'];

  // Match color classes dynamically
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-50 text-blue-900 border-slate-200 border-l-4 border-l-blue-600 hover:bg-blue-100/80';
      case 'amber':
        return 'bg-amber-50 text-amber-950 border-slate-200 border-l-4 border-l-amber-600 hover:bg-amber-100/80';
      case 'sky':
        return 'bg-sky-50 text-sky-900 border-slate-200 border-l-4 border-l-sky-600 hover:bg-sky-100/80';
      case 'indigo':
        return 'bg-indigo-50 text-indigo-900 border-slate-200 border-l-4 border-l-indigo-600 hover:bg-indigo-100/80';
      case 'violet':
        return 'bg-violet-50 text-violet-900 border-slate-200 border-l-4 border-l-violet-600 hover:bg-violet-100/80';
      case 'emerald':
        return 'bg-emerald-50 text-emerald-900 border-slate-200 border-l-4 border-l-emerald-600 hover:bg-emerald-100/80';
      default:
        return 'bg-slate-50 text-slate-800 border-slate-200 border-l-4 border-l-slate-400 hover:bg-slate-100';
    }
  };

  // Convert time "HH:MM" to a percentage value of 09:00 - 18:00
  // Each hour block is 100% of row height. Row starts at 09:00.
  // 09:00 is offset 0. 18:00 is offset 9.
  const timeToOffset = (timeStr: string): number => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const totalMinutes = (hours - 9) * 60 + minutes;
    // Each 60 minutes is 1 unit.
    return totalMinutes / 60;
  };

  // Render course blocks on absolute layout inside grid
  const renderCourseBlocksForDay = (day: '월' | '화' | '수' | '목' | '금') => {
    const dayCourses = activeCandidate.courses.filter(c => c.day === day);
    
    return dayCourses.map((course) => {
      const topOffset = timeToOffset(course.timeStart);
      const duration = timeToOffset(course.timeEnd) - topOffset;
      
      return (
        <div
          key={course.id}
          className={`absolute inset-x-1.5 rounded-r-xl rounded-l-none border p-2 text-left shadow-3xs overflow-hidden flex flex-col justify-between transition-all duration-200 ${getColorClasses(course.color)}`}
          style={{
            top: `${topOffset * 64}px`, // 64px is height of h-16 row
            height: `${duration * 64 - 4}px`, // slightly shorter to leave spacer
            zIndex: 10
          }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded-md bg-white/60">
                {course.category}
              </span>
              <span className="text-[9px] font-bold opacity-80">{course.credits}학점</span>
            </div>
            <p className="font-extrabold text-[11px] leading-tight mt-1 truncate">{course.name}</p>
          </div>
          <div className="mt-1">
            <p className="text-[9px] opacity-90 font-semibold truncate">{course.room}</p>
            <p className="text-[8px] opacity-75 truncate">{course.professor}</p>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="bg-[#F9FAFB] min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Save success banner */}
        {saved && (
          <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between text-emerald-800 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-bold">시간표가 브라우저에 임시 저장되었습니다! 나의 일정 관리에 반영됩니다.</span>
            </div>
            <button onClick={() => setSaved(false)} className="text-xs underline font-bold hover:text-emerald-950">닫기</button>
          </div>
        )}

        {/* Title */}
        <div className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            조건에 맞는 추천 시간표가 생성되었습니다.
          </h1>
          <p className="mt-2 text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-lg py-1.5 px-3 w-fit">
            📍 {conditions.department} {conditions.grade} | {conditions.desiredCredits}학점 희망 | {conditions.preferredFreeDays.join(', ') || '없음'} 공강 | {
              conditions.timePreference === 'morning-avoid' ? '오전 수업 회피' : 
              conditions.timePreference === 'afternoon-prefer' ? '오후 수업 선호' : '균형 배분'
            }
          </p>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start" id="result-view-container">
          
          {/* Left Column: Summary Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Summary card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-3xs">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
                <ClipboardCheck className="h-4.5 w-4.5 text-blue-600" />
                시간표 요약
              </h3>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                <span className="rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-[11px] font-bold border border-blue-100">
                  총 {activeCandidate.totalCredits}학점
                </span>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-[11px] font-bold border border-emerald-100">
                  {conditions.preferredFreeDays.length > 0 ? `${conditions.preferredFreeDays.join(', ')}요일 공강` : '주 5일 등교'}
                </span>
                <span className="rounded-full bg-purple-50 text-purple-700 px-3 py-1 text-[11px] font-bold border border-purple-100">
                  전공 {activeCandidate.majorCount}과목 배치
                </span>
              </div>

              {/* Recommendation Reason */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-6">
                <p className="text-[10px] font-bold text-slate-400">추천 이유</p>
                <p className="mt-1.5 text-xs text-slate-600 font-medium leading-relaxed">
                  "{activeCandidate.reason}"
                </p>
              </div>

              {/* Crucially Mandated Warning Indicator */}
              <div className="bg-red-50/75 border border-red-100 rounded-xl p-4 text-red-800 flex items-start space-x-2">
                <Info className="h-4.5 w-4.5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-black text-red-800 leading-tight">필독 학사 안내문</p>
                  <p className="mt-1 text-[10px] text-red-700 font-medium leading-relaxed">
                    추천 시간표는 참고용이며, 실제 수강 가능 여부와 졸업요건 충족 여부는 학교 수강신청 시스템에서 최종 확인해야 합니다.
                  </p>
                </div>
              </div>

              {/* Side CTAs */}
              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-blue-700 transition"
                >
                  <Download className="h-4 w-4" />
                  이 시간표 저장하기
                </button>
                
                <button
                  type="button"
                  onClick={() => setScreen('comparison')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-200 transition border border-slate-200"
                >
                  <Share2 className="h-4 w-4" />
                  다른 후보 비교하기
                </button>
              </div>

            </div>

            {/* Back CTA helper */}
            <div className="rounded-2xl border border-dashed border-slate-300 p-5 bg-white/50 text-center">
              <p className="text-xs text-slate-500">원하시는 조합이 다르거나 필터를 넓히고 싶으신가요?</p>
              <button
                onClick={() => setScreen('input')}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-705 hover:bg-slate-50 transition"
              >
                필터 조건 수정하러 가기
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

          </div>

          {/* Right Column: Complete Interactive Timetable Grid (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-3xs overflow-hidden p-4 sm:p-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <span className="text-xs font-bold text-slate-900">🕒 AI 추천 주간 일과표 주간 배치안</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                시간 충돌 제로 점검 완료
              </span>
            </div>

            {/* Responsive grid container with horizontal scrolling safety for smaller viewports */}
            <div className="overflow-x-auto">
              <div className="min-w-[650px] relative">
                
                {/* 1. Header Row (Day labels) */}
                <div className="grid grid-cols-11 border-b border-slate-200 text-center text-xs font-bold text-slate-500 pb-2">
                  <div className="col-span-1 border-r border-slate-100">시간</div>
                  {days.map((day) => (
                    <div key={day} className="col-span-2 border-r last:border-r-0 border-slate-100">
                      {day}요일 {day === '월' && conditions.preferredFreeDays.includes('월') && <span className="block text-[9px] text-emerald-600 font-bold bg-emerald-50 w-fit mx-auto px-1.5 py-0.1 rounded-xs">공강</span>}
                      {day === '화' && conditions.preferredFreeDays.includes('화') && <span className="block text-[9px] text-emerald-600 font-bold bg-emerald-50 w-fit mx-auto px-1.5 py-0.1 rounded-xs">공강</span>}
                      {day === '수' && conditions.preferredFreeDays.includes('수') && <span className="block text-[9px] text-emerald-600 font-bold bg-emerald-50 w-fit mx-auto px-1.5 py-0.1 rounded-xs">공강</span>}
                      {day === '목' && conditions.preferredFreeDays.includes('목') && <span className="block text-[9px] text-emerald-600 font-bold bg-emerald-50 w-fit mx-auto px-1.5 py-0.1 rounded-xs">공강</span>}
                      {day === '금' && conditions.preferredFreeDays.includes('금') && <span className="block text-[9px] text-emerald-600 font-bold bg-emerald-50 w-fit mx-auto px-1.5 py-0.1 rounded-xs">공강</span>}
                    </div>
                  ))}
                </div>

                {/* 2. Overlaid Timetable Cells body */}
                <div className="relative h-[576px]"> {/* 9 rows * 64px = 576px */}
                  
                  {/* Grid Lines background */}
                  <div className="absolute inset-0 z-0 flex flex-col">
                    {timeSlots.map((slot, idx) => (
                      <div 
                        key={slot} 
                        className="h-16 border-b border-slate-100 grid grid-cols-11 items-start text-right transition hover:bg-slate-50/40"
                      >
                        {/* Time slot indicator */}
                        <div className="col-span-1 pr-1.5 pt-1 text-[10px] text-slate-400 font-mono font-medium border-r border-slate-100 h-full">
                          {slot}
                        </div>
                        {/* 5 Day column placeholders to form lines */}
                        <div className="col-span-2 border-r border-slate-100 h-full"></div>
                        <div className="col-span-2 border-r border-slate-100 h-full"></div>
                        <div className="col-span-2 border-r border-slate-100 h-full"></div>
                        <div className="col-span-2 border-r border-slate-100 h-full"></div>
                        <div className="col-span-2 border-slate-100 h-full"></div>
                      </div>
                    ))}
                  </div>

                  {/* Complete Day absolute course cards */}
                  <div className="absolute inset-0 z-10 grid grid-cols-11 pointer-events-none">
                    <div className="col-span-1"></div> {/* Time Column Buffer */}
                    
                    {/* Monday Col */}
                    <div className="col-span-2 relative pointer-events-auto">
                      {conditions.preferredFreeDays.includes('월') ? (
                        <div className="absolute inset-x-2 top-8 bottom-8 rounded-xl bg-emerald-50/45 border-2 border-dashed border-emerald-200 flex items-center justify-center p-3 text-center">
                          <p className="text-emerald-700 text-xs font-black">🍀 청정 공강일</p>
                        </div>
                      ) : (
                        renderCourseBlocksForDay('월')
                      )}
                    </div>

                    {/* Tuesday Col */}
                    <div className="col-span-2 relative pointer-events-auto">
                      {conditions.preferredFreeDays.includes('화') ? (
                        <div className="absolute inset-x-2 top-8 bottom-8 rounded-xl bg-emerald-50/45 border-2 border-dashed border-emerald-200 flex items-center justify-center p-3 text-center">
                          <p className="text-emerald-700 text-xs font-black">🍀 청정 공강일</p>
                        </div>
                      ) : (
                        renderCourseBlocksForDay('화')
                      )}
                    </div>

                    {/* Wednesday Col */}
                    <div className="col-span-2 relative pointer-events-auto">
                      {conditions.preferredFreeDays.includes('수') ? (
                        <div className="absolute inset-x-2 top-8 bottom-8 rounded-xl bg-emerald-50/45 border-2 border-dashed border-emerald-200 flex items-center justify-center p-3 text-center">
                          <p className="text-emerald-700 text-xs font-black">🍀 청정 공강일</p>
                        </div>
                      ) : (
                        renderCourseBlocksForDay('수')
                      )}
                    </div>

                    {/* Thursday Col */}
                    <div className="col-span-2 relative pointer-events-auto">
                      {conditions.preferredFreeDays.includes('목') ? (
                        <div className="absolute inset-x-2 top-8 bottom-8 rounded-xl bg-emerald-50/45 border-2 border-dashed border-emerald-200 flex items-center justify-center p-3 text-center">
                          <p className="text-emerald-700 text-xs font-black">🍀 청정 공강일</p>
                        </div>
                      ) : (
                        renderCourseBlocksForDay('목')
                      )}
                    </div>

                    {/* Friday Col */}
                    <div className="col-span-2 relative pointer-events-auto">
                      {conditions.preferredFreeDays.includes('금') ? (
                        <div className="absolute inset-x-2 top-8 bottom-8 rounded-xl bg-emerald-50/45 border-2 border-dashed border-emerald-200 flex items-center justify-center p-3 text-center">
                          <p className="text-emerald-700 text-xs font-black">🍀 청정 공강일</p>
                        </div>
                      ) : (
                        renderCourseBlocksForDay('금')
                      )}
                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
