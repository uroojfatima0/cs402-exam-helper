export interface MCQ {
  question: string;
  options: string[];
  correctIndex: number;
  correctExplanation: string; 
  comprehensiveExplanation: string;
}

export interface ShortQuestion {
  question: string;
  answer: string;
}

export interface LongQuestion {
  question: string;
  answer: string;
}

export interface ChapterContent {
  id: string;
  chapterTitle: string;
  mcqs: MCQ[];
  shortQuestions: ShortQuestion[];
  longQuestions: LongQuestion[];
}

export interface SubjectOverview {
  title: string;
  code: string;
  description: string;
  importance: string[];
  learningOutcomes: string[];
  connections: {
    field: string;
    description: string;
  }[];
}
