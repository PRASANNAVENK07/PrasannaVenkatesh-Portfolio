export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'ml' | 'cv' | 'xai' | 'rl';
  highlightColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface Certificate {
  id: string;
  title: string;
  icon: string;
}

export interface StudyPlanDay {
  day: number;
  focus: string;
  topics: string[];
  resources: string[];
  estimatedHours: number;
}

export interface StudyPlan {
  subject: string;
  durationDays: number;
  learningStyle: string;
  dailyHours: number;
  schedule: StudyPlanDay[];
  expertTips: string[];
}
