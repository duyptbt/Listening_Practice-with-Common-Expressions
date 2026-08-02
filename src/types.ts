export type ExerciseId = 'ex1_a' | 'ex1_b' | 'ex2' | 'ex3';

export type AppMode = 'practice' | 'test' | 'answer_key' | 'scripts' | 'bookmarks';

export type Language = 'en' | 'vi';

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanationNote?: string;
  explanationNoteVi?: string;
}

export interface Question {
  id: string;
  unit: number;
  exercise: number; // 1, 2, or 3
  part?: 'A' | 'B' | null;
  exerciseTitle: string;
  questionNumber: number;
  targetWord: string;
  script: string; // Sentence or Dialogue
  speakerInfo?: string;
  options: QuestionOption[];
  correctAnswerId: string;
  correctAnswerText: string;
  detailedExplanation: string;
  detailedExplanationVi?: string;
  phoneticTip?: string;
  grammarCategory?: string; // e.g., "Time Expressions", "Quantity", "Comparisons"
}

export interface ExerciseMeta {
  id: ExerciseId;
  unit: number;
  number: number;
  part?: 'A' | 'B' | null;
  title: string;
  subtitle: string;
  subtitleVi?: string;
  instruction: string;
  instructionVi?: string;
  description: string;
  descriptionVi?: string;
  questionCount: number;
  type: 'time_sentence' | 'time_dialogue' | 'quantity_dialogue' | 'comparison_sentence';
}

export interface UserAnswers {
  [questionId: string]: string; // questionId -> selectedOptionId
}

export interface UserStats {
  completedQuestions: string[]; // questionIds
  bookmarks: string[]; // questionIds
  scoreHistory: {
    exerciseId: ExerciseId;
    score: number;
    total: number;
    timestamp: number;
  }[];
}

export interface TTSSettings {
  rate: number; // 0.75, 1, 1.25
  pitch: number; // 1
  voiceURI: string | null;
  voice2URI?: string | null;
  autoPlayNext: boolean;
}
