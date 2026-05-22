import React from 'react';
import { AppScreen } from '../types';
import { CalendarX, HelpCircle, ArrowLeft } from 'lucide-react';

interface EmptyScreenProps {
  setScreen: (screen: AppScreen) => void;
  resetToInput: () => void;
}

export default function EmptyScreen({ setScreen, resetToInput }: EmptyScreenProps) {
  return (
    <div className="bg-gray-50/50 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-200 p-8 shadow-xl text-center space-y-6">
        
        {/* Crossed Calendar Graphic */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-600 border border-orange-100">
          <CalendarX className="h-8 w-8" />
        </div>

        {/* Messaging Block */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight sm:text-2xl">
            현재 조건에 맞는 시간표가 없습니다.
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
            요망하시는 이수 학점이 과도하거나 공강 선호 요일 요건(월~금 다수 선택)이 너무 좁게 설정되어 수식 계산이 불가능할 수 있습니다. 필터 조건을 완화하여 다시 검색해보세요.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={resetToInput}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-bold text-white shadow-md shadow-blue-100 hover:bg-blue-700 transition"
            id="empty-btn-modify"
          >
            <ArrowLeft className="h-4 w-4" />
            조건 수정하기
          </button>
          
          <button
            onClick={() => setScreen('hero')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-150 px-5 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-200 transition"
          >
            첫 화면으로
          </button>
        </div>

      </div>
    </div>
  );
}
