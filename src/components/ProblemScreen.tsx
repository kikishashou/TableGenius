import React from 'react';
import { AppScreen } from '../types';
import { MOCK_IMAGES } from '../mockData';
import { HelpCircle, GraduationCap, Calendar, Clock, RotateCcw, ArrowRight } from 'lucide-react';

interface ProblemScreenProps {
  setScreen: (screen: AppScreen) => void;
}

export default function ProblemScreen({ setScreen }: ProblemScreenProps) {
  const studyingImg = MOCK_IMAGES.find(img => img.category === 'studying')?.url;

  return (
    <div className="bg-[#F9FAFB] min-h-screen py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 border border-blue-100">
            <HelpCircle className="h-3 ml-0.5" />
            <span>The Challenge</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            시간표 짜기, 왜 이렇게 어려울까요?
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500 leading-relaxed">
            매 학기 반복되는 수강신청 스트레스. 완벽한 시간표를 만들기 위해 우리가 겪고 있는 보이지 않는 장벽들을 아래 네 가지로 정밀 분석했습니다.
          </p>
        </div>

        {/* 4 Problem Cards - Bento style Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          
          {/* Card 1: Graduation Caps */}
          <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200 flex space-x-4">
            <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">복잡한 졸업요건과 전공 필수품</h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                수많은 전공 필수 과목과 까다로운 교양 영역 요건들을 매 학기 번거롭게 직접 대조하고 자가진단하는 것은 무척 불편하고, 휴먼 에러가 발생하기 쉽습니다.
              </p>
            </div>
          </div>

          {/* Card 2: Calendar Difficulty */}
          <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200 flex space-x-4">
            <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">맞추기 힘든 공강과 시간대 맞물림</h3>
              <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                바라는 특정 요일에 공강을 확실히 걸어내고, 강의 건물 간 도보 이동 동선을 최단 거리로 타이트하게 통제해내는 스케줄 구조는 마치 난해한 퍼즐을 맞추는 힘든 작업입니다.
              </p>
            </div>
          </div>

          {/* Card 3: Manual Fatigue */}
          <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200 flex space-x-4">
            <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">강의 목록 직접 수시 비교의 피로감</h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                포털에 공시된 수십 수백 가지 실시간 개설 강좌 파일을 주먹구구식 수작업 메모장으로 매칭하고 번갈아 그리며 비교해가는 원시적인 방식은 막대한 체력과 수면 피로를 부릅니다.
              </p>
            </div>
          </div>

          {/* Card 4: Cognitive load */}
          <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200 flex space-x-4">
            <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">최적의 조합을 찾아내는 심각한 머리싸움</h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                나만의 등교 시간 선호, 교수의 자율 평점, 과제 난이도 필터 등 극도의 다중 조건 배열 속에 가장 최선책을 논리적으로 필터링하는 것은 뇌 용량을 초과하는 피로한 부담입니다.
              </p>
            </div>
          </div>

        </div>

        {/* Small educational photo banner */}
        {studyingImg && (
          <div className="mt-12 overflow-hidden rounded-2xl relative shadow-sm max-w-2xl mx-auto h-48 border border-slate-200">
            <img 
              src={studyingImg} 
              alt="Students consulting schedule together" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-slate-900/30 flex items-center p-6">
              <p className="text-white text-base font-bold max-w-md">
                이제, 인공지능 TableGenius 엔진이 당신 대신 수만 가지의 조건 수식을 전개하여 딱 1초 만에 깔끔하게 배정해 드립니다.
              </p>
            </div>
          </div>
        )}

        {/* Bottom Navigation button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setScreen('input')}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-md shadow-blue-100 hover:bg-blue-700 transition"
            id="problem-btn-submit"
          >
            나의 조건 입력하기
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
