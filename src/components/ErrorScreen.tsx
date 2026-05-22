import React from 'react';
import { AppScreen } from '../types';
import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react';

interface ErrorScreenProps {
  setScreen: (screen: AppScreen) => void;
  resetToInput: () => void;
}

export default function ErrorScreen({ setScreen, resetToInput }: ErrorScreenProps) {
  const handleRetry = () => {
    setScreen('loading');
    // After artificial loading, let's go to success Result to simulate a successful retry!
    // This is stellar developer logic.
    setTimeout(() => {
      setScreen('result');
    }, 1500);
  };

  return (
    <div className="bg-gray-50/50 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-rose-100 p-8 shadow-xl text-center space-y-6">
        
        {/* Warning Icon with pulse */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600 border border-rose-100 animate-pulse">
          <AlertTriangle className="h-8 w-8" />
        </div>

        {/* Messaging Block */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight sm:text-2xl">
            시간표 추천 중 문제가 발생했습니다.
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
            네트워크 학사 정보 연산 모듈과의 일시적인 타임아웃이나 대기열 경합 오작동이 발생했습니다. 일시적인 요인이니 아래 버튼을 눌러 다시 조회해주세요.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleRetry}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-bold text-white shadow-md shadow-blue-100 hover:bg-blue-700 transition"
            id="error-btn-retry"
          >
            <RefreshCw className="h-4 w-4" />
            다시 시도하기
          </button>
          
          <button
            onClick={resetToInput}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-150 px-5 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-200 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            입력화면으로
          </button>
        </div>

      </div>
    </div>
  );
}
