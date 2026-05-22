export interface UserConditions {
  department: string;
  grade: string;
  desiredCredits: number;
  preferredFreeDays: string[]; // ['월', '화', ...]
  timePreference: 'morning-avoid' | 'afternoon-prefer' | 'balanced'; // 오전 수업 회피, 오후 수업 선호, 균형 잡힌 분배
  priorityMajor: boolean; // 전공 우선 배치
}

export interface Course {
  id: string;
  name: string;
  code: string;
  category: '전공' | '교양' | '전공필수' | '교양필수';
  credits: number;
  professor: string;
  room: string;
  day: '월' | '화' | '수' | '목' | '금';
  timeStart: string; // "11:00"
  timeEnd: string; // "12:30"
  color: string; // tailwind color class prefix
}

export interface TimetableCandidate {
  id: string; // 'A' | 'B' | 'C'
  name: string; // "후보 A"
  tag: string; // "Best Balance"
  tagColor: string;
  subtitle: string; // "균형 잡힌 학습과 휴식"
  badges: string[]; // ["18학점", "월요 공강", "전공 중심"]
  totalCredits: number;
  freeDays: string; // "월요일" or "월, 금요일"
  majorCount: number;
  morningClassStatus: string; // "있음 (주 2회)"
  score: number; // e.g. 95 / 100
  reason: string; // Recommendation description
  courses: Course[];
}

export type AppScreen =
  | 'hero'          // 1. Start / Hero screen
  | 'problem'       // 2. Problem explanation screen
  | 'input'         // 3. User condition input screen
  | 'loading'       // 4. AI recommendation loading screen
  | 'result'        // 5. Recommendation result screen
  | 'comparison'    // 6. Candidate timetable comparison screen
  | 'empty'         // 7. Empty result screen
  | 'error';        // 8. Error state screen
