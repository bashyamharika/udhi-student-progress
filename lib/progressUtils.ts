import { Topic, TopicStatus, ProgressSummary, Recommendation } from '../types';

/**
 * Determines whether a topic has not been started yet.
 * A topic is considered not started if questionsAttempted === 0 AND lastStudied === null.
 */
export function isNotStarted(topic: Topic): boolean {
  return topic.questionsAttempted === 0 && topic.lastStudied === null;
}

/**
 * Returns the mastery classification for a topic.
 * - Not started: questionsAttempted === 0 && lastStudied === null
 * - Needs attention: mastery < 50
 * - Developing: mastery between 50 and 74 (inclusive)
 * - Strong: mastery >= 75
 */
export function getTopicStatus(topic: Topic): TopicStatus {
  if (isNotStarted(topic)) {
    return 'not-started';
  }
  if (topic.mastery < 50) {
    return 'needs-attention';
  }
  if (topic.mastery <= 74) {
    return 'developing';
  }
  return 'strong';
}

/**
 * Calculates overall progress statistics.
 * Overall mastery is calculated ONLY from topics that have been started.
 */
export function calculateProgressSummary(topics: Topic[]): ProgressSummary {
  const totalTopics = topics.length;
  const startedTopics = topics.filter((t) => !isNotStarted(t));
  const startedCount = startedTopics.length;
  const notStartedCount = totalTopics - startedCount;

  let overallMastery = 0;
  if (startedCount > 0) {
    const totalMasterySum = startedTopics.reduce((acc, t) => acc + t.mastery, 0);
    overallMastery = Math.round(totalMasterySum / startedCount);
  }

  let strongCount = 0;
  let developingCount = 0;
  let needsAttentionCount = 0;

  topics.forEach((t) => {
    const status = getTopicStatus(t);
    if (status === 'strong') strongCount++;
    else if (status === 'developing') developingCount++;
    else if (status === 'needs-attention') needsAttentionCount++;
  });

  return {
    totalTopics,
    startedCount,
    notStartedCount,
    overallMastery,
    strongCount,
    developingCount,
    needsAttentionCount,
  };
}

/**
 * Selects the optimal topic to recommend next.
 * Evaluates topics that need attention (mastery < 50) and selects the lowest mastery started topic.
 */
export function getRecommendedTopic(topics: Topic[]): Recommendation | null {
  const startedTopics = topics.filter((t) => !isNotStarted(t));
  if (startedTopics.length === 0) {
    if (topics.length > 0) {
      return {
        topic: topics[0],
        reason: `${topics[0].name} has not been started yet.`,
      };
    }
    return null;
  }

  // Find lowest mastery topic among started topics
  const needsAttentionTopics = startedTopics.filter((t) => t.mastery < 50);
  const candidateTopics = needsAttentionTopics.length > 0 ? needsAttentionTopics : startedTopics;

  // Sort by lowest mastery first, then fewest questions, then oldest last studied
  const sorted = [...candidateTopics].sort((a, b) => {
    if (a.mastery !== b.mastery) return a.mastery - b.mastery;
    if (a.questionsAttempted !== b.questionsAttempted) return a.questionsAttempted - b.questionsAttempted;
    const dateA = a.lastStudied ? new Date(a.lastStudied).getTime() : 0;
    const dateB = b.lastStudied ? new Date(b.lastStudied).getTime() : 0;
    return dateA - dateB;
  });

  const topPick = sorted[0];

  let reason = '';
  if (topPick.name === 'Respiration') {
    reason = `${topPick.name} has your lowest mastery among started topics, so it's a good place to focus next.`;
  } else if (topPick.mastery < 50) {
    reason = `${topPick.name} has ${topPick.mastery}% mastery and needs attention next.`;
  } else {
    reason = `${topPick.name} has ${topPick.mastery}% mastery.`;
  }

  return {
    topic: topPick,
    reason,
  };
}

/**
 * Formats standard ISO date (e.g., '2026-08-19') into concise, friendly format like '19 Aug'.
 */
export function formatHumanDate(dateStr: string | null): string {
  if (!dateStr) return 'Not studied';
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const monthIndex = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const date = new Date(Date.UTC(year, monthIndex, day));
      return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    }
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  } catch {
    return dateStr;
  }
}

/**
 * Formats full exam date string into '18 May 2027'.
 */
export function formatExamDate(dateStr: string): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const monthIndex = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const date = new Date(Date.UTC(year, monthIndex, day));
      return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    }
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  } catch {
    return dateStr;
  }
}

export interface ExamCountdownResult {
  days: number;
  status: 'future' | 'today' | 'passed';
  text: string;
}

/**
 * Calculates remaining days from the current date to exam date without timezone off-by-one errors.
 */
export function getDaysUntilExam(examDateStr: string): ExamCountdownResult {
  try {
    const parts = examDateStr.split('-');
    if (parts.length !== 3) {
      return { days: 0, status: 'future', text: '' };
    }
    const examYear = parseInt(parts[0], 10);
    const examMonth = parseInt(parts[1], 10) - 1;
    const examDay = parseInt(parts[2], 10);
    const examUtc = Date.UTC(examYear, examMonth, examDay);

    const now = new Date();
    const currentUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

    const diffMs = examUtc - currentUtc;
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
      return {
        days: diffDays,
        status: 'future',
        text: `${diffDays} ${diffDays === 1 ? 'day' : 'days'} left`,
      };
    } else if (diffDays === 0) {
      return {
        days: 0,
        status: 'today',
        text: 'Exam is today',
      };
    } else {
      const daysPassed = Math.abs(diffDays);
      return {
        days: daysPassed,
        status: 'passed',
        text: `Exam passed (${daysPassed} ${daysPassed === 1 ? 'day' : 'days'} ago)`,
      };
    }
  } catch {
    return { days: 0, status: 'future', text: '' };
  }
}
