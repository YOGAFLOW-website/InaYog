export interface AsanaItem {
  id: string;
  name: string;
  sanskrit: string;
  holdSeconds: number;
  focus: string;
  cue: string;
}

export interface WeekPlan {
  week: number;
  title: string;
  summary: string;
  sessionsCount: number;
  avgMinutes: number;
  holdRange: string;
  status: 'completed' | 'current' | 'upcoming';
  completedSessions: number;
}

export interface SessionRecord {
  id: string;
  week: number;
  day: number;
  title: string;
  durationMin: number;
  asanas: AsanaItem[];
}

export interface ReportEntry {
  asana: string;
  status: 'aligned' | 'adjust';
  alignedShare: number;
  note: string;
}

export const EIGHT_WEEK_PROGRAM: WeekPlan[] = [
  {
    week: 1,
    title: 'Foundation',
    summary: 'Learn the basic poses and how to follow the AI posture check.',
    sessionsCount: 7,
    avgMinutes: 18,
    holdRange: '15–20s holds',
    status: 'completed',
    completedSessions: 7,
  },
  {
    week: 2,
    title: 'Spinal mobility',
    summary: 'Help the spine move more freely after hours of sitting.',
    sessionsCount: 7,
    avgMinutes: 20,
    holdRange: '20–25s holds',
    status: 'completed',
    completedSessions: 7,
  },
  {
    week: 3,
    title: 'Core stability',
    summary: 'Strengthen the muscles that support your lower back.',
    sessionsCount: 7,
    avgMinutes: 22,
    holdRange: '25–30s holds',
    status: 'current',
    completedSessions: 3,
  },
  {
    week: 4,
    title: 'Hip mobility',
    summary: 'Loosen hips that stay tight from a full day at a desk.',
    sessionsCount: 7,
    avgMinutes: 24,
    holdRange: '30–35s holds',
    status: 'upcoming',
    completedSessions: 0,
  },
  {
    week: 5,
    title: 'Back strengthening',
    summary: 'Build steady strength through the upper and lower back.',
    sessionsCount: 7,
    avgMinutes: 25,
    holdRange: '30–40s holds',
    status: 'upcoming',
    completedSessions: 0,
  },
  {
    week: 6,
    title: 'Neck and upper back',
    summary: 'Work gently on the area strained by laptops and screens.',
    sessionsCount: 7,
    avgMinutes: 22,
    holdRange: '35–45s holds',
    status: 'upcoming',
    completedSessions: 0,
  },
  {
    week: 7,
    title: 'Integration',
    summary: 'Combine earlier weeks into longer, calmer sequences.',
    sessionsCount: 7,
    avgMinutes: 26,
    holdRange: '40–50s holds',
    status: 'upcoming',
    completedSessions: 0,
  },
  {
    week: 8,
    title: 'Posture for life',
    summary: 'Build a daily practice you can keep after the 8 weeks.',
    sessionsCount: 7,
    avgMinutes: 25,
    holdRange: '45–60s holds',
    status: 'upcoming',
    completedSessions: 0,
  },
];

export const TODAY_SESSION: SessionRecord = {
  id: 'w3-d4',
  week: 3,
  day: 4,
  title: 'Mid-week core & spine reset',
  durationMin: 22,
  asanas: [
    {
      id: 'tadasana',
      name: 'Mountain pose',
      sanskrit: 'ताड़ासन',
      holdSeconds: 25,
      focus: 'Shoulder alignment',
      cue: 'Drop your shoulders away from your ears.',
    },
    {
      id: 'marjaryasana',
      name: 'Cat–cow stretch',
      sanskrit: 'मार्जरीआसन',
      holdSeconds: 30,
      focus: 'Spinal length',
      cue: 'Straighten your back between breaths.',
    },
    {
      id: 'bhujangasana',
      name: 'Cobra pose',
      sanskrit: 'भुजंगासन',
      holdSeconds: 25,
      focus: 'Lower back & chest',
      cue: 'Keep your elbows tucked near your ribs.',
    },
    {
      id: 'balasana',
      name: 'Child’s pose',
      sanskrit: 'बालासन',
      holdSeconds: 35,
      focus: 'Upper back release',
      cue: 'Let your forehead rest softly and breathe slow.',
    },
    {
      id: 'sukhasana',
      name: 'Easy seated pose',
      sanskrit: 'सुखासन',
      holdSeconds: 30,
      focus: 'Neck stack',
      cue: 'Bring your chin slightly back over your chest.',
    },
  ],
};

export const SAMPLE_AFTER_SESSION_REPORT: ReportEntry[] = [
  {
    asana: 'Mountain pose',
    status: 'aligned',
    alignedShare: 88,
    note: 'Shoulders stayed level through the full 25s hold.',
  },
  {
    asana: 'Cat–cow stretch',
    status: 'adjust',
    alignedShare: 64,
    note: 'Straighten your back slightly at the centre transition.',
  },
  {
    asana: 'Cobra pose',
    status: 'aligned',
    alignedShare: 81,
    note: 'Chest lifted evenly with elbows close to the ribs.',
  },
  {
    asana: 'Easy seated pose',
    status: 'adjust',
    alignedShare: 69,
    note: 'Bring your chin slightly back to avoid forward neck drift.',
  },
];

export const SAMPLE_WEEKLY_PROGRESS = [
  { label: 'Wk 1', alignedPct: 54, holdSec: 16 },
  { label: 'Wk 2', alignedPct: 62, holdSec: 22 },
  { label: 'Wk 3', alignedPct: 71, holdSec: 27 },
  { label: 'Wk 4', alignedPct: 74, holdSec: 32 },
  { label: 'Wk 5', alignedPct: 78, holdSec: 36 },
  { label: 'Wk 6', alignedPct: 82, holdSec: 40 },
  { label: 'Wk 7', alignedPct: 85, holdSec: 44 },
  { label: 'Wk 8', alignedPct: 89, holdSec: 50 },
];

export const FAQ_ITEMS = [
  {
    q: 'Is my video uploaded?',
    a: 'No. Your video never leaves your device. The AI checks your posture locally on your phone or laptop. We only save practice results so we can build your reports and progress view.',
  },
  {
    q: 'Do I need yoga experience?',
    a: 'No. The program starts with the basics in week 1 and builds up slowly across 56 daily sessions.',
  },
  {
    q: 'What do I need?',
    a: 'A phone or laptop with a camera and enough floor space for your full body to be in view, about 2 metres back from the screen.',
  },
  {
    q: 'How is this different from YouTube yoga?',
    a: 'A video cannot see you. InaYog checks your posture through your camera while you practise and follows a structured 8-week plan.',
  },
  {
    q: 'Are the classes live?',
    a: 'No. The instructor videos are recorded in clear steps. Your posture check happens in real time while you practise.',
  },
  {
    q: 'Can I join if I have an injury or severe pain?',
    a: 'Speak to a doctor before you start. InaYog is a yoga program designed for everyday desk-related stiffness, not medical treatment. Stop if a pose hurts.',
  },
  {
    q: 'What is the difference between Yoga Flow and InaYog?',
    a: 'Yoga Flow Private Limited is the company. InaYog is its first product.',
  },
];
