import React, { useState } from 'react';
import { UserConditions, AppScreen } from '../types';
import { DEPARTMENTS, GRADES, CREDIT_OPTIONS, MOCK_IMAGES } from '../mockData';
import { Sparkles, HelpCircle, GraduationCap, Check, HelpCircle as HelpIcon, ArrowRight, ToggleLeft, ToggleRight, Settings, Clock } from 'lucide-react';

interface InputScreenProps {
  conditions: UserConditions;
  setConditions: (conditions: UserConditions) => void;
  onSubmit: (conditions: UserConditions) => void;
  setScreen: (screen: AppScreen) => void;
}

export default function InputScreen({ conditions, setConditions, onSubmit, setScreen }: InputScreenProps) {
  // Local state for interactive form before submission
  const [department, setDepartment] = useState(conditions.department || DEPARTMENTS[0]);
  const [grade, setGrade] = useState(conditions.grade || GRADES[2]); // 3학년 by default
  const [desiredCredits, setDesiredCredits] = useState<number>(conditions.desiredCredits || 18);
  const [preferredFreeDays, setPreferredFreeDays] = useState<string[]>(conditions.preferredFreeDays || ['월']);
  const [timePreference, setTimePreference] = useState<'morning-avoid' | 'afternoon-prefer' | 'balanced'>(conditions.timePreference || 'morning-avoid');
  const [priorityMajor, setPriorityMajor] = useState<boolean>(conditions.priorityMajor);
  
  // Custom interactive simulation selectors for Demo State
  const [simulateEmpty, setSimulateEmpty] = useState(false);
  const [simulateError, setSimulateError] = useState(false);

  // Toggle free days array
  const handleToggleDay = (day: string) => {
    if (preferredFreeDays.includes(day)) {
      setPreferredFreeDays(preferredFreeDays.filter(d => d !== day));
    } else {
      setPreferredFreeDays([...preferredFreeDays, day]);
    }
  };

  // Submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedConditions: UserConditions = {
      department,
      grade,
      desiredCredits,
      preferredFreeDays,
      timePreference,
      priorityMajor
    };

    setConditions(updatedConditions);

    // Call parents submit, but we can override screen transitions if simulation is enabled!
    if (simulateError) {
      setScreen('loading');
      setTimeout(() => {
        setScreen('error');
      }, 1500);
    } else if (simulateEmpty || (preferredFreeDays.length >= 4 && desiredCredits >= 21)) {
      // Natural trigger of empty screen based on impossible constraints
      setScreen('loading');
      setTimeout(() => {
        setScreen('empty');
      }, 1800);
    } else {
      onSubmit(updatedConditions);
    }
  };

  // Set standard demo defaults (Kim Min-jun persona)
  const applyMinjunDemo = () => {
    setDepartment('인공지능학과');
    setGrade('3학년');
    setDesiredCredits(18);
    setPreferredFreeDays(['월']);
    setTimePreference('morning-avoid');
    setPriorityMajor(true);
    setSimulateEmpty(false);
    setSimulateError(false);
  };

  const studentImg = MOCK_IMAGES.find(img => img.category === 'university_students')?.url;

  return (
    <div className="bg-[#F9FAFB] min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Helper Top Breadcrumb/Title */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">시간표 조건 입력</h1>
            <p className="mt-1 text-sm text-slate-500">완벽한 학기를 만들기 위한 당신만의 맞춤 스케줄 요건을 알려주세요.</p>
          </div>
          <button 
            type="button"
            onClick={applyMinjunDemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 transition shadow-3xs"
          >
            <Settings className="h-3.5 w-3.5" />
            민준이 예제 채워넣기 (인공지능 3학년)
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Left: Input Form Card (8 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-3xs" id="input-form-container">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Section Tag */}
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <GraduationCap className="h-5 w-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">기본 정보</h3>
              </div>

              {/* Grid 1: Major & Year */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="department-select" className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">학과 선택</label>
                  <select
                    id="department-select"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition duration-200"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="grade-select" className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">학년 선택</label>
                  <select
                    id="grade-select"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition duration-200"
                  >
                    {GRADES.map((gr) => (
                      <option key={gr} value={gr}>{gr}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Input 3: Desired credits */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">희망 학점 수</label>
                <div className="flex flex-wrap gap-2.5">
                  {CREDIT_OPTIONS.map((creditOption) => (
                    <button
                      type="button"
                      key={creditOption}
                      onClick={() => setDesiredCredits(creditOption)}
                      className={`flex-1 min-w-[70px] rounded-xl border p-3.5 text-sm font-bold transition duration-200 text-center ${
                        desiredCredits === creditOption
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {creditOption}학점
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400 font-medium">※ 수강 학사 권장범위: 15학점 ~ 21학점</p>
              </div>

              {/* Section 2 Tag */}
              <div className="flex items-center gap-2 border-b border-slate-100 pt-2 pb-3">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">선호도 설정</h3>
              </div>

              {/* Multi-select: Preferred Free Days */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">공강 선호 요일 <span className="font-normal text-slate-400">(다중 선택 가능)</span></label>
                  {preferredFreeDays.length === 0 && <span className="text-[10px] text-orange-500 font-semibold bg-orange-50 px-2 py-0.5 rounded">공강 없음 설정</span>}
                </div>
                <div className="mt-2.5 flex gap-2">
                  {['월', '화', '수', '목', '금'].map((day) => {
                    const isSelected = preferredFreeDays.includes(day);
                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => handleToggleDay(day)}
                        className={`flex-1 h-12 rounded-xl border text-sm font-bold transition duration-200 flex items-center justify-center ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        {day}
                        {isSelected && <span className="text-[10px] font-black text-blue-500 ml-1">공강</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card Radio Options: Timeslot Preference */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">시간대 선호</label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  
                  {/* Morning Avoid */}
                  <button
                    type="button"
                    onClick={() => setTimePreference('morning-avoid')}
                    className={`rounded-xl border p-4 text-left transition duration-200 ${
                      timePreference === 'morning-avoid'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50 text-orange-600 border border-orange-100 mb-2">
                      <Clock className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-bold">오전 수업 회피</p>
                    <p className="mt-1 text-[10px] text-slate-400 leading-tight">오전 9~11시 수업을 피해 늦은 주간 시작을 지향합니다.</p>
                  </button>

                  {/* Afternoon Prefer */}
                  <button
                    type="button"
                    onClick={() => setTimePreference('afternoon-prefer')}
                    className={`rounded-xl border p-4 text-left transition duration-200 ${
                      timePreference === 'afternoon-prefer'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100 mb-2">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-bold">오후 수업 선호</p>
                    <p className="mt-1 text-[10px] text-slate-400 leading-tight">대부분의 핵심 학업을 오후(13~18시) 시간대로 집중 배정합니다.</p>
                  </button>

                  {/* Balanced Distribution */}
                  <button
                    type="button"
                    onClick={() => setTimePreference('balanced')}
                    className={`rounded-xl border p-4 text-left transition duration-200 ${
                      timePreference === 'balanced'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100 mb-2">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-bold">균형 잡힌 분배</p>
                    <p className="mt-1 text-[10px] text-slate-400 leading-tight">등교 시간과 귀가 시간이 전체 골고루 어우러지게 분배합니다.</p>
                  </button>

                </div>
              </div>

              {/* Major Priority Switch */}
              <div className="flex items-center justify-between rounded-xl border border-slate-150 bg-[#F9FAFB] p-4">
                <div>
                  <p className="text-xs font-extrabold text-slate-800">전공 우선 배치 정책</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">교양 과목보다 학점 단수가 높은 필수 전공 강좌를 우선 배분하여 동선을 계산합니다.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPriorityMajor(!priorityMajor)}
                  className="text-blue-600 hover:text-blue-700 focus:outline-none transition-transform active:scale-95"
                >
                  {priorityMajor ? (
                    <ToggleRight className="h-9 w-9 text-blue-600" />
                  ) : (
                    <ToggleLeft className="h-9 w-9 text-slate-350" />
                  )}
                </button>
              </div>

              {/* Advanced Demo simulation switches inside form card */}
              <div className="pt-2 border-t border-dotted border-slate-200">
                <p className="text-[10px] font-black tracking-wider text-slate-400 uppercase mb-2">DEMO SIMULATOR CONTROLS (테스트용 옵션)</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={simulateEmpty} 
                      onChange={(e) => {
                        setSimulateEmpty(e.target.checked);
                        if (e.target.checked) setSimulateError(false);
                      }}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                    />
                    <span className="font-semibold">빈 결과 화면 시뮬레이션 (Empty State)</span>
                  </label>

                  <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={simulateError} 
                      onChange={(e) => {
                        setSimulateError(e.target.checked);
                        if (e.target.checked) setSimulateEmpty(false);
                      }}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                    />
                    <span className="font-semibold text-rose-500">에러 오작동 시뮬레이션 (Error State)</span>
                  </label>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-md shadow-blue-100 hover:bg-blue-700 transition"
                  id="input-btn-submit"
                >
                  <Sparkles className="h-4.5 w-4.5" />
                  시간표 추천받기
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </form>
          </div>

          {/* Right: Informational Side Card (4 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Image card overlayed with AI Optimization text */}
            {studentImg && (
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-3xs aspect-3/4">
                <img
                  src={studentImg}
                  alt="Student using tablet in library"
                  className="absolute inset-0 h-full w-full object-cover brightness-95"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glassmorphism banner overlay */}
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-slate-900/80 backdrop-blur-md p-4 text-white border border-white/10 shadow-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
                    <span className="text-xs font-black tracking-widest text-amber-400">AI OPTIMIZATION ENGINE</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">동급 최고의 매칭 속도</h4>
                  <p className="mt-1 text-[10px] text-slate-300 leading-relaxed">
                    TableGenius AI는 수만 가지의 가능한 학점 및 강의실 조합을 전면 분석하여 단 수초 만에 피로 동선, 필수 과목 누락을 점검해 줍니다.
                  </p>
                </div>
              </div>
            )}

            {/* Persona Reminder Box */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
              <h5 className="text-xs font-bold text-amber-800">💡 꿀팁! 시간표 수동 테스트 방법</h5>
              <p className="mt-1.5 text-[11px] text-amber-700 leading-relaxed font-semibold">
                자유로운 선택형 조건입니다. 만약 <span className="underline">4일 이상의 공강</span>(예: 월, 화, 수, 목 공강 체크)과 <span className="underline">21학점 이상</span>을 동시에 선택하시면 필터 요건이 너무 타이트해져 <strong className="text-red-600">"빈 시간표 결과(Empty)"</strong> 화면을 자연스럽게 유도해 보실 수 있습니다.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
