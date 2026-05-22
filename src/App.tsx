/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserConditions, AppScreen, TimetableCandidate } from './types';
import { MOCK_CANDIDATES } from './mockData';

// Component imports
import Header from './components/Header';
import Footer from './components/Footer';
import HeroScreen from './components/HeroScreen';
import ProblemScreen from './components/ProblemScreen';
import InputScreen from './components/InputScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import ComparisonScreen from './components/ComparisonScreen';
import EmptyScreen from './components/EmptyScreen';
import ErrorScreen from './components/ErrorScreen';
import DemoPanel from './components/DemoPanel';

export default function App() {
  // 1. App State for Navigation
  const [screen, setScreen] = useState<AppScreen>('hero');

  // 2. State for User Selected Conditions (Defaulting to Kim Minjun's persona based on design guidelines)
  const [conditions, setConditions] = useState<UserConditions>({
    department: '인공지능학과',
    grade: '3학년',
    desiredCredits: 18,
    preferredFreeDays: ['월'],
    timePreference: 'morning-avoid',
    priorityMajor: true,
  });

  // 3. State for Active Recommended Timetable Candidate
  const [activeCandidate, setActiveCandidate] = useState<TimetableCandidate>(MOCK_CANDIDATES[0]);

  // Handler when user inputs form is submitted
  const handleFormSubmit = (updatedConditions: UserConditions) => {
    setConditions(updatedConditions);
    
    // Determine which candidate fits their credit value
    // (If they choose 21 credits they get Candidate B, 15 credits gets Candidate C, 18 credits gets Candidate A)
    if (updatedConditions.desiredCredits === 21) {
      setActiveCandidate(MOCK_CANDIDATES[1]); // Candidate B
    } else if (updatedConditions.desiredCredits === 15) {
      setActiveCandidate(MOCK_CANDIDATES[2]); // Candidate C
    } else {
      setActiveCandidate(MOCK_CANDIDATES[0]); // Candidate A
    }

    // Go to Loading state first, which auto-navigates to Success Result state
    setScreen('loading');
  };

  // Reset to original Minjun's persona
  const handleResetToInput = () => {
    setConditions({
      department: '인공지능학과',
      grade: '3학년',
      desiredCredits: 18,
      preferredFreeDays: ['월'],
      timePreference: 'morning-avoid',
      priorityMajor: true,
    });
    setActiveCandidate(MOCK_CANDIDATES[0]);
    setScreen('input');
  };

  // 4. Render active screen content based on state
  const renderActiveScreen = () => {
    switch (screen) {
      case 'hero':
        return <HeroScreen setScreen={setScreen} />;
      
      case 'problem':
        return <ProblemScreen setScreen={setScreen} />;
      
      case 'input':
        return (
          <InputScreen
            conditions={conditions}
            setConditions={setConditions}
            onSubmit={handleFormSubmit}
            setScreen={setScreen}
          />
        );
      
      case 'loading':
        return (
          <LoadingScreen
            onComplete={() => {
              setScreen('result');
            }}
          />
        );
      
      case 'result':
        return (
          <ResultScreen
            conditions={conditions}
            setScreen={setScreen}
            candidate={activeCandidate}
          />
        );
      
      case 'comparison':
        return (
          <ComparisonScreen
            onSelectCandidate={(cand) => {
              setActiveCandidate(cand);
              // Also map conditions dynamically to explain it correctly
              setConditions(prev => ({
                ...prev,
                desiredCredits: cand.totalCredits,
                preferredFreeDays: cand.freeDays.includes('월, 금') ? ['월', '금'] : cand.freeDays.includes('월') ? ['월'] : cand.freeDays.includes('화') ? ['화'] : [],
                timePreference: cand.id === 'C' ? 'afternoon-prefer' : cand.id === 'B' ? 'balanced' : 'morning-avoid'
              }));
            }}
            setScreen={setScreen}
          />
        );
      
      case 'empty':
        return <EmptyScreen setScreen={setScreen} resetToInput={handleResetToInput} />;
      
      case 'error':
        return <ErrorScreen setScreen={setScreen} resetToInput={handleResetToInput} />;
      
      default:
        return <HeroScreen setScreen={setScreen} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/50 pb-24 text-gray-900 selection:bg-blue-100 selection:text-blue-900 leading-normal antialiased">
      
      {/* Dynamic Header */}
      <Header 
        currentScreen={screen} 
        setScreen={setScreen} 
        resetToInput={handleResetToInput} 
      />

      {/* Main Page Slot */}
      <main className="flex-grow">
        {renderActiveScreen()}
      </main>

      {/* Persistent Academic Footer */}
      <Footer />

      {/* Floating Demo Control Sandbox */}
      <DemoPanel 
        currentScreen={screen} 
        setScreen={setScreen} 
        onClearSimulate={() => {}} 
      />

    </div>
  );
}
