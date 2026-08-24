import { Topic } from "@/data/student";

export function isStarted(topic: Topic): boolean {
  return topic.questionsAttempted > 0;
}

export function getStartedTopics(topics: Topic[]): Topic[] {
  return topics.filter(isStarted);
}

export function getNotStartedTopics(topics: Topic[]): Topic[] {
  return topics.filter((topic) => !isStarted(topic));
}

export function getOverallMastery(topics: Topic[]): number {
  const startedTopics = getStartedTopics(topics);

  if (startedTopics.length === 0) {
    return 0;
  }

  const total = startedTopics.reduce(
    (sum, topic) => sum + topic.mastery,
    0
  );

  return Math.round(total / startedTopics.length);
}

export function getRecommendedTopic(topics: Topic[]): Topic | null {
  const startedTopics = getStartedTopics(topics);

  if (startedTopics.length === 0) {
    return getNotStartedTopics(topics)[0] ?? null;
  }

  return [...startedTopics].sort(
    (a, b) => a.mastery - b.mastery
  )[0] ?? null;
}

export function getTopicStatus(topic: Topic) {
  if (!isStarted(topic)) {
    return "not-started";
  }

  if (topic.mastery < 50) {
    return "needs-attention";
  }

  if (topic.mastery < 75) {
    return "developing";
  }

  return "strong";
}