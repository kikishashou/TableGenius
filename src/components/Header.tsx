import React from 'react';
import { AppScreen } from '../types';
import { Calendar, User } from 'lucide-react';

interface HeaderProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  resetToInput: () => void;
}

export default function Header({ currentScreen, setScreen, resetToInput }: HeaderProps) {
  // Determine if a tab is active based on the screen
  const isTabActive = (tab: string) => {
    switch (tab) {
      case 'problem':
        return currentScreen === 'problem';
      case 'input':
        return currentScreen === 'input';
      case 'recommendation':
        return currentScreen === 'result' || currentScreen === 'loading' || currentScreen === 'empty' || currentScreen === 'error';
      case 'comparison':
        return currentScreen === 'comparison';
      default:
        return false;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and Brand */}
        <div 
          className="flex cursor-pointer items-center space-x-2 text-blue-600 transition hover:opacity-90"
          onClick={() => setScreen('hero')}
          id="nav-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-2xl">
            T
          </div>
          <span className="text-xl font-bold tracking-tight text-blue-600">
            Table<span className="text-slate-900">Genius</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 h-full">
          <button
            onClick={() => setScreen('problem')}
            className={`h-16 text-sm font-medium border-b-2 transition duration-200 flex items-center ${
              isTabActive('problem')
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-950'
            }`}
            id="nav-tab-problem"
          >
            수강 문제
          </button>
          
          <button
            onClick={() => setScreen('input')}
            className={`h-16 text-sm font-medium border-b-2 transition duration-200 flex items-center ${
              isTabActive('input')
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-950'
            }`}
            id="nav-tab-input"
          >
            조건 설정
          </button>

          <button
            onClick={() => {
              setScreen('result');
            }}
            className={`h-16 text-sm font-medium border-b-2 transition duration-200 flex items-center ${
              isTabActive('recommendation')
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-950'
            }`}
            id="nav-tab-recommendation"
          >
            추천 시간표
          </button>

          <button
            onClick={() => setScreen('comparison')}
            className={`h-16 text-sm font-medium border-b-2 transition duration-200 flex items-center ${
              isTabActive('comparison')
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-950'
            }`}
            id="nav-tab-comparison"
          >
            후보 비교
          </button>
        </nav>

        {/* User profile & Start Button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={resetToInput}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition"
            id="nav-btn-start"
          >
            시작하기
          </button>
          
          <div className="flex h-8 w-8 rounded-full bg-slate-200 cursor-pointer border border-slate-300 hover:bg-slate-300 transition"></div>
        </div>
      </div>
      
      {/* Mobile navigation assistance alert */}
      <div className="md:hidden flex space-x-1 justify-around border-t border-slate-100 py-2 bg-slate-50 px-2">
        <button 
          onClick={() => setScreen('problem')}
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg ${isTabActive('problem') ? 'bg-blue-600 text-white' : 'text-slate-600 bg-white border border-slate-200'}`}
        >
          문제상황
        </button>
        <button 
          onClick={() => setScreen('input')}
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg ${isTabActive('input') ? 'bg-blue-600 text-white' : 'text-slate-600 bg-white border border-slate-200'}`}
        >
          조건설정
        </button>
        <button 
          onClick={() => setScreen('result')}
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg ${isTabActive('recommendation') ? 'bg-blue-600 text-white' : 'text-slate-600 bg-white border border-slate-200'}`}
        >
          추천결과
        </button>
        <button 
          onClick={() => setScreen('comparison')}
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg ${isTabActive('comparison') ? 'bg-blue-600 text-white' : 'text-slate-600 bg-white border border-slate-200'}`}
        >
          후보비교
        </button>
      </div>
    </header>
  );
}
