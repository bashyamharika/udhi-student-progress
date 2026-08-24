export interface Student {
  name: string;
  subject: string;
  examBoard: string;
  examDate: string;
}

export interface Topic {
  id: number;
  name: string;
  mastery: number;
  questionsAttempted: number;
  lastStudied: string | null;
}

export interface StudentProgressData {
  student: Student;
  topics: Topic[];
}

export type TopicStatus = 'strong' | 'developing' | 'needs-attention' | 'not-started';

export type TopicFilter = 'all' | 'needs-attention' | 'developing' | 'strong' | 'not-started';

export type TopicSortOption = 'recommended' | 'mastery-asc' | 'mastery-desc' | 'questions' | 'name';

export interface ProgressSummary {
  totalTopics: number;
  startedCount: number;
  notStartedCount: number;
  overallMastery: number;
  strongCount: number;
  developingCount: number;
  needsAttentionCount: number;
}

export interface Recommendation {
  topic: Topic;
  reason: string;
}
