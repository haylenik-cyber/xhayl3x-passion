export enum CoPilotMode {
  Outreach = 'OUTREACH',
  Response = 'RESPONSE',
  Boundary = 'BOUNDARY',
  TruthOrDare = 'TRUTH_OR_DARE',
  ScreeningQuestions = 'SCREENING_QUESTIONS',
  EmergencyStarter = 'EMERGENCY_STARTER',
  Icebreakers = 'ICEBREAKERS',
}

export interface CardContent {
  type: 'Truth' | 'Dare';
  text: string;
}

export interface TruthOrDarePack {
  id: string;
  name: string;
  description: string;
  truths: string[];
  dares: string[];
}

export enum Tone {
  Playful = 'Playful',
  Direct = 'Direct',
  Sensual = 'Sensual',
  Respectful = 'Respectful',
  Humorous = 'Humorous',
}

export interface Suggestion {
  id: string;
  text: string;
}

export type QuestionCategory = 'safety' | 'desireAlignment' | 'communicationStyle';

export interface IcebreakerQuestion {
  question: string;
  followUp: string;
}

export interface IcebreakerCategory {
  id: string;
  name: string;
  questions: IcebreakerQuestion[];
}
