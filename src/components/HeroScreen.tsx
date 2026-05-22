import React from 'react';
import { AppScreen } from '../types';
import { MOCK_IMAGES } from '../mockData';
import { Sparkles, ArrowRight, Play, CheckCircle, Users, Layers, Award } from 'lucide-react';

interface HeroScreenProps {
  setScreen: (screen: AppScreen) => void;
}

export default function HeroScreen({ setScreen }: HeroScreenProps) {
  // Use image 1 (campus_life) and image 6 (ai_recommendation) for visual representations here
  const campusImg = MOCK_IMAGES.find(img => img.category === 'campus_life')?.url;
  const aiImg = MOCK_IMAGES.find(img => img.category === 'ai_recommendation')?.url;

  return (
    <div className="bg-[#F9FAFB] min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        
        {/* Main Hero Container */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:pt-12">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            {/* AI Smart Badge */}
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-600 border border-blue-100 shadow-3xs">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>AI 기반 스마트 추천</span>
            </div>

            {/* Typography pair */}
            <div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl leading-tight">
                나에게 딱 맞는 시간표,
                <br />
                <span className="text-blue-600 relative inline-block mt-1">
                  AI로 완성하세요
                </span>
              </h1>
              <p className="mt-4 text-sm text-slate-500 max-w-lg leading-relaxed">
                TableGenius는 대학생의 수강신청 고민을 해결합니다. 학과, 학점, 공강 선호도를 완벽히 반영한 철저한 최적의 시간표를 지능적으로 추천받으세요. 더 이상 골치 아프게 경우의 수를 그리며 밤새지 마세요.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setScreen('problem')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-100 hover:bg-blue-700 transition"
                id="hero-btn-start"
              >
                시간표 추천 시작하기
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                onClick={() => setScreen('input')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <Play className="h-4 w-4 fill-slate-500 text-slate-500" />
                조건 바로입력
              </button>
            </div>

            {/* Social Proof */}
            <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                <span className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600 font-mono">김</span>
                <span className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-600 font-mono">이</span>
                <span className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600 font-mono">박</span>
              </div>
              <p className="text-xs font-semibold text-slate-600 bg-slate-100 py-1 px-3 rounded-full">
                🔥 이미 <span className="text-blue-600 font-bold">10,000명 이상</span>의 대학생들이 사용 중입니다
              </p>
            </div>

          </div>

          {/* Right Image/Widget Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl bg-white p-4 shadow-sm border border-slate-200">
              
              {/* Card Main Image */}
              <div className="overflow-hidden rounded-2xl aspect-4/3 bg-slate-100 border border-slate-100 relative">
                <img
                  src={aiImg}
                  alt="AI Assistant Recommendation"
                  className="h-full w-full object-cover transition duration-300 hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating Badge A: Perfect Free Day */}
              <div className="absolute -top-3 -left-4 flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm border border-slate-100">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 leading-none">OPTIMIZER</p>
                  <p className="text-xs font-bold text-slate-800">월요일 공강 최적화</p>
                </div>
              </div>

              {/* Floating Badge B: Preview Chart */}
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-white p-3.5 shadow-md border border-slate-100 w-52">
                <p className="text-[10px] font-bold text-slate-400">추천 시간표 예시</p>
                <div className="mt-1.5 flex items-end justify-between h-10 px-1 border-b border-slate-200 gap-1.5">
                  <div className="w-full bg-slate-100 h-2 rounded-t-xs"></div>
                  <div className="w-full bg-blue-500 h-7 rounded-t-xs"></div>
                  <div className="w-full bg-blue-400 h-8 rounded-t-xs"></div>
                  <div className="w-full bg-slate-100 h-2 rounded-t-xs"></div>
                  <div className="w-full bg-blue-500 h-9 rounded-t-xs"></div>
                </div>
                <div className="mt-1 flex justify-between text-[8px] font-bold text-slate-400">
                  <span>월</span><span>화</span><span>수</span><span>목</span><span>금</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Custom Section: 왜 TableGenius인가요? */}
        <div className="mt-24 sm:mt-32 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">ABOUT TABLEGENIUS</h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            왜 TableGenius인가요?
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500">
            복잡한 수강편람과 전공 필수 과목, 그리고 당신의 라이프스타일까지 완벽화 설계하고 배정하는 스케줄링 기술을 체험하세요.
          </p>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 text-left">
            {/* Value Card 1 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">맞춤형 조건 설정</h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                선호하는 공강 요일, 최소/최대 희망 학점, 복잡한 전공 필수 과목 등 아주 디테일한 요건을 직관적으로 설정하고 설계할 수 있습니다.
              </p>
            </div>

            {/* Value Card 2 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-3xs hover:shadow-sm transition duration-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">AI 기반 경우의 수 탐색</h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                순간적인 키워드 필터링을 넘어, 자체 최적화 스케줄 코어 엔진이 가능한 모든 시간대 조합을 논리 분석하여 조건에 가장 부합하는 시간표 후보군 세트들을 1초 만에 제안합니다.
              </p>
            </div>
          </div>
        </div>

        {/* 8-Image College Life Showcase Section */}
        <div className="mt-24 sm:mt-32">
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">SCHOLARLY SHOWCASE</h2>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              대학 캠퍼스 라이프 & 디지털 에듀테크
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500">
              성공적인 주간 시간표 최적화 뒤에는 대학생들의 치열한 피로 동선 관리와 열정적인 면학 일상이 깃들어 있습니다.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {MOCK_IMAGES.map((img) => (
              <div 
                key={img.id}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-3xs hover:shadow-md transition duration-300"
              >
                {/* Image */}
                <div className="overflow-hidden aspect-video bg-slate-100 relative">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-2 left-2 text-[8px] font-black tracking-widest text-blue-600 bg-blue-100 px-2 py-1 rounded-md uppercase border border-blue-200">
                    {img.category.replace('_', ' ')}
                  </span>
                </div>

                {/* Captions */}
                <div className="p-3">
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition truncate">
                    {img.title}
                  </h4>
                  <p className="mt-1 text-[9px] text-slate-500 line-clamp-2 leading-tight">
                    {img.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
