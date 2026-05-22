import React from 'react';
import { AppScreen } from '../types';
import { Settings, Eye } from 'lucide-react';

interface DemoPanelProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  onClearSimulate?: () => void;
}

export default function DemoPanel({ currentScreen, setScreen, onClearSimulate }: DemoPanelProps) {
  // Configured screens to show in control panel
  const screensList: { id: AppScreen; label: string; num: string }[] = [
    { id: 'hero', label: '1. Start Hero', num: 'A-1' },
    { id: 'problem', label: '2. Problem', num: 'B-1' },
    { id: 'input', label: '3. Input Conditions', num: 'C-1' },
    { id: 'loading', label: '4. AI Loading', num: 'D-1' },
    { id: 'result', label: '5. Recommendation Result', num: 'E-1' },
    { id: 'comparison', label: '6. Candidate Comparison', num: 'F-1' },
    { id: 'empty', label: '7. Empty Result State', num: 'G-1' },
    { id: 'error', label: '8. Error State View', num: 'H-1' }
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl bg-gray-900/90 backdrop-blur-md rounded-2xl border border-gray-800 p-3.5 text-white shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Caption */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 font-mono text-[10px] font-black text-white">
            <Settings className="h-3 w-3 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <p className="text-[10px] font-black tracking-wider text-gray-300 uppercase leading-none">DEMO SANDBOX CONTROLLERS</p>
            <p className="text-[8px] text-gray-400 mt-1 font-semibold">Stitch 프로토타입 8개 화면 요구사항 즉시 이동 및 테스트</p>
          </div>
        </div>

        {/* Buttons List */}
        <div className="flex flex-wrap gap-1 items-center justify-center">
          {screensList.map((sc) => {
            const isActive = currentScreen === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => {
                  if (onClearSimulate) onClearSimulate();
                  setScreen(sc.id);
                }}
                className={`py-1 px-2.5 rounded-lg text-[10px] font-bold tracking-tight transition duration-150 flex items-center gap-1 border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                    : 'bg-gray-800/80 text-gray-400 border-gray-700 hover:text-white hover:bg-gray-800'
                }`}
              >
                <span className="font-mono text-[8px] font-extrabold bg-black/30 px-1 py-0.5 rounded text-gray-300">
                  {sc.num}
                </span>
                <span>{sc.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
