import { TimetableCandidate, Course } from './types';

// Mock images requested by the user requirements (at least 8 relevant images)
export interface MockImage {
  id: string;
  category: string;
  title: string;
  url: string;
  description: string;
}

export const MOCK_IMAGES: MockImage[] = [
  {
    id: 'img-1',
    category: 'campus_life',
    title: '아름다운 대학 캠퍼스',
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    description: '활기찬 푸른 잔디와 벽돌 건물이 어우러진 현대적인 대학 캠퍼스 풍경'
  },
  {
    id: 'img-2',
    category: 'studying',
    title: '도서관에서 스터디하는 학생들',
    url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    description: '노트북과 전공 서적을 보며 의견을 교환하며 열정적으로 토론을 나누는 대학생 팀'
  },
  {
    id: 'img-3',
    category: 'university_students',
    title: '강의실 수업 준비',
    url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    description: '테블릿 컴퓨터와 공책으로 수강신청 교과목을 세밀하게 정리하는 스마트한 학생들'
  },
  {
    id: 'img-4',
    category: 'timetable_planning',
    title: '스케줄 기획 및 캘린더',
    url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800',
    description: '성공적인 수강신청을 위해 다양한 색상의 포스트잇으로 한 주의 학점을 계획하는 모습'
  },
  {
    id: 'img-5',
    category: 'course_registration',
    title: '수강신청 전략 세우기',
    url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    description: '온라인 포털 화면을 띄워두고 전공 필수와 교양 시간대 중복 여부를 정밀 분석하는 시간'
  },
  {
    id: 'img-6',
    category: 'ai_recommendation',
    title: 'AI 인텔리전트 추천 시스템',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    description: '디지털 네온 그래픽이 가미된 최첨단 AI 신경망과 추천 데이터 연산 알고리즘 시각화'
  },
  {
    id: 'img-7',
    category: 'schedule_check',
    title: '모바일 시간표 확인',
    url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800',
    description: '등하굣길 대중교통 안에서 개인 스마트폰으로 확정된 한 주의 강의 경로를 확인하는 학생'
  },
  {
    id: 'img-8',
    category: 'education_technology',
    title: '최신 교육 정보 기술',
    url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800',
    description: '수많은 학업 데이터베이스가 한데 모여 고속 연산 및 매칭 최적화를 이루는 디지털 라이브러리'
  }
];

// Available drop-downs in User Condition Input Screen
export const DEPARTMENTS = [
  '인공지능학과',
  '컴퓨터공학과',
  '소프트웨어학과',
  '경영학과',
  '전자공학과',
  '디자인학과',
  '심리학과'
];

export const GRADES = [
  '1학년',
  '2학년',
  '3학년',
  '4학년'
];

export const CREDIT_OPTIONS = [15, 18, 21, 23];

// Courses comprising CANDIDATE A (18 credits, 월요 공강, 오전 회피)
export const COURSES_A: Course[] = [
  {
    id: 'a1',
    name: '머신러닝 기초',
    code: 'AI301',
    category: '전공',
    credits: 3,
    professor: '김태균 교수',
    room: '공학관 301',
    day: '화',
    timeStart: '11:00',
    timeEnd: '12:30',
    color: 'blue'
  },
  {
    id: 'a2',
    name: '머신러닝 기초',
    code: 'AI301',
    category: '전공',
    credits: 3,
    professor: '김태균 교수',
    room: '공학관 301',
    day: '목',
    timeStart: '11:00',
    timeEnd: '12:30',
    color: 'blue'
  },
  {
    id: 'a3',
    name: '창의적 글쓰기',
    code: 'GE102',
    category: '교양',
    credits: 3,
    professor: '박지혜 교수',
    room: '인문관 102',
    day: '수',
    timeStart: '11:30',
    timeEnd: '13:00',
    color: 'amber'
  },
  {
    id: 'a4',
    name: '알고리즘 분석',
    code: 'AI304',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 405',
    day: '화',
    timeStart: '13:00',
    timeEnd: '14:30',
    color: 'sky'
  },
  {
    id: 'a5',
    name: '알고리즘 분석',
    code: 'AI304',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 405',
    day: '목',
    timeStart: '13:00',
    timeEnd: '14:30',
    color: 'sky'
  },
  {
    id: 'a6',
    name: '데이터베이스',
    code: 'CS204',
    category: '전공',
    credits: 3,
    professor: '정성훈 교수',
    room: 'IT관 201',
    day: '수',
    timeStart: '14:00',
    timeEnd: '16:00',
    color: 'indigo'
  },
  {
    id: 'a7',
    name: '인공지능 실습',
    code: 'AI305',
    category: '전공필수',
    credits: 3,
    professor: '최동현 교수',
    room: '실습실 A',
    day: '화',
    timeStart: '14:30',
    timeEnd: '17:00',
    color: 'violet'
  },
  {
    id: 'a8',
    name: '현대사회와 기술',
    code: 'GE201',
    category: '교양필수',
    credits: 3,
    professor: '홍승우 교수',
    room: '온라인',
    day: '금',
    timeStart: '16:00',
    timeEnd: '17:00',
    color: 'emerald'
  }
];

// Courses comprising CANDIDATE B (21 credits, 화요일 공강, 오전 많음)
export const COURSES_B: Course[] = [
  {
    id: 'b1',
    name: '머신러닝 기초',
    code: 'AI301',
    category: '전공',
    credits: 3,
    professor: '김태균 교수',
    room: '공학관 301',
    day: '월',
    timeStart: '09:00',
    timeEnd: '10:30',
    color: 'blue'
  },
  {
    id: 'b2',
    name: '머신러닝 기초',
    code: 'AI301',
    category: '전공',
    credits: 3,
    professor: '김태균 교수',
    room: '공학관 301',
    day: '수',
    timeStart: '09:00',
    timeEnd: '10:30',
    color: 'blue'
  },
  {
    id: 'b3',
    name: '자연어 처리 실무',
    code: 'AI310',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 101',
    day: '월',
    timeStart: '11:00',
    timeEnd: '12:30',
    color: 'rose'
  },
  {
    id: 'b4',
    name: '자연어 처리 실무',
    code: 'AI310',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 101',
    day: '수',
    timeStart: '11:00',
    timeEnd: '12:30',
    color: 'rose'
  },
  {
    id: 'b5',
    name: '딥러닝 심화학습',
    code: 'AI402',
    category: '전공필수',
    credits: 3,
    professor: '황우석 교수',
    room: '공학관 502',
    day: '목',
    timeStart: '09:30',
    timeEnd: '12:00',
    color: 'violet'
  },
  {
    id: 'b6',
    name: '디지털 혁신 경제',
    code: 'GE304',
    category: '교양',
    credits: 3,
    professor: '류현순 교수',
    room: '상경관 202',
    day: '목',
    timeStart: '13:00',
    timeEnd: '15:00',
    color: 'amber'
  },
  {
    id: 'b7',
    name: '알고리즘 분석',
    code: 'AI304',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 405',
    day: '월',
    timeStart: '14:30',
    timeEnd: '16:00',
    color: 'sky'
  },
  {
    id: 'b8',
    name: '알고리즘 분석',
    code: 'AI304',
    category: '전공',
    credits: 3,
    professor: '이정우 교수',
    room: 'IT관 405',
    day: '수',
    timeStart: '14:30',
    timeEnd: '16:00',
    color: 'sky'
  },
  {
    id: 'b9',
    name: '데이터 구조 응용',
    code: 'CS202',
    category: '전공',
    credits: 3,
    professor: '정성훈 교수',
    room: 'IT관 103',
    day: '금',
    timeStart: '10:00',
    timeEnd: '12:30',
    color: 'indigo'
  }
];

// Courses comprising CANDIDATE C (15 credits, 월/금 공강, 오전 아예 없음)
export const COURSES_C: Course[] = [
  {
    id: 'c1',
    name: '데이터베이스 유비쿼터스',
    code: 'CS204',
    category: '전공',
    credits: 3,
    professor: '정성훈 교수',
    room: 'IT관 201',
    day: '화',
    timeStart: '13:00',
    timeEnd: '15:00',
    color: 'indigo'
  },
  {
    id: 'c2',
    name: '컴퓨터 그래픽스 개론',
    code: 'CS312',
    category: '전공',
    credits: 3,
    professor: '조윤호 교수',
    room: '멀티미디어동 202',
    day: '화',
    timeStart: '15:30',
    timeEnd: '18:00',
    color: 'emerald'
  },
  {
    id: 'c3',
    name: '인공지능 실습',
    code: 'AI305',
    category: '전공필수',
    credits: 3,
    professor: '최동현 교수',
    room: '실습실 A',
    day: '수',
    timeStart: '14:00',
    timeEnd: '16:30',
    color: 'violet'
  },
  {
    id: 'c4',
    name: '현대사회와 기술',
    code: 'GE201',
    category: '교양필수',
    credits: 3,
    professor: '홍승우 교수',
    room: '온라인',
    day: '목',
    timeStart: '14:00',
    timeEnd: '15:30',
    color: 'emerald'
  },
  {
    id: 'c5',
    name: '창의적 글쓰기',
    code: 'GE102',
    category: '교양',
    credits: 3,
    professor: '박지혜 교수',
    room: '인문관 102',
    day: '목',
    timeStart: '16:00',
    timeEnd: '17:30',
    color: 'amber'
  }
];

export const MOCK_CANDIDATES: TimetableCandidate[] = [
  {
    id: 'A',
    name: '후보 A',
    tag: 'Best Balance',
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    subtitle: '균형 잡힌 학습과 휴식',
    badges: ['18학점', '월요 공강', '전공 중심'],
    totalCredits: 18,
    freeDays: '월요일',
    majorCount: 4,
    morningClassStatus: '있음 (주 2회)',
    score: 95,
    reason: '전공 필수 과목을 효율적으로 배치하면서, 희망하신 월요일 오프라인 공강 확보와 화/목/금 오전 시간대의 여유 수면 시간을 극대화했습니다.',
    courses: COURSES_A
  },
  {
    id: 'B',
    name: '후보 B',
    tag: 'AI 추천',
    tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    subtitle: '고학점 이수 목표',
    badges: ['21학점', '화요 공강', '고학점 설계'],
    totalCredits: 21,
    freeDays: '화요일',
    majorCount: 5,
    morningClassStatus: '많음 (주 4회)',
    score: 88,
    reason: '성실하고 깊이 있는 학업량을 희망하는 학생을 위해 21학점을 채우며, 밀도 높은 강의 연계와 화요일 하루 전체 청정 공강을 결함 배치했습니다.',
    courses: COURSES_B
  },
  {
    id: 'C',
    name: '후보 C',
    tag: 'Free-Time Focused',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
    subtitle: '여유로운 개인 시간 확보',
    badges: ['15학점', '월/금 공강', '개인 시간 확보'],
    totalCredits: 15,
    freeDays: '월, 금요일',
    majorCount: 3,
    morningClassStatus: '없음',
    score: 91,
    reason: '등하교 피로를 덜어주는 월요일과 금요일 주 4일제(주 3일 등교) 최적화 배치안입니다. 모든 일과가 정오 이후 시작되어 여가 개발에 이상적입니다.',
    courses: COURSES_C
  }
];
