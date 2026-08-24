"use client";

import React, { useState } from "react";
import { INITIAL_STUDENT_DATA } from "../data/studentData";
import { Topic, TopicFilter } from "../types";
import {
  calculateProgressSummary,
  getRecommendedTopic,
} from "../lib/progressUtils";

import { Header } from "../components/Header";
import { ProgressOverview } from "../components/ProgressOverview";
import { RecommendationCard } from "../components/RecommendationCard";
import { TopicGrid } from "../components/TopicGrid";
import { TopicModal } from "../components/TopicModal";

export default function Page() {
  const [data] = useState(INITIAL_STUDENT_DATA);
  const [activeFilter, setActiveFilter] = useState<TopicFilter>("all");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const summary = calculateProgressSummary(data.topics);
  const recommendation = getRecommendedTopic(data.topics);

  const handleOpenTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const handleContinueRecommended = (topicId: number) => {
    const topic = data.topics.find((topic) => topic.id === topicId);

    if (topic) {
      setSelectedTopic(topic);
      setIsModalOpen(true);
    }
  };

  const handleFilterSelect = (filter: TopicFilter) => {
    setActiveFilter(filter);

    document
      .getElementById("topic-overview-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <div className="min-h-screen bg-stone-50/80 text-stone-900 flex flex-col font-sans">
      <Header student={data.student} />

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Hi {data.student.name} 👋
            </h2>

            <p className="text-sm text-stone-600 mt-1">
              Here&apos;s where you stand and what to focus on next.
            </p>
          </div>
        </div>

        <ProgressOverview
          summary={summary}
          activeFilter={activeFilter}
          onSelectFilter={handleFilterSelect}
        />

        {recommendation && (
          <RecommendationCard
            recommendation={recommendation}
            onContinue={handleContinueRecommended}
          />
        )}

        <TopicGrid
          topics={data.topics}
          recommendedTopicId={recommendation?.topic.id}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectTopic={handleOpenTopic}
        />
      </main>

      <TopicModal
        topic={selectedTopic}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <footer className="w-full bg-white border-t border-stone-200/80 py-6 mt-12 text-xs text-stone-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-teal-800 text-white flex items-center justify-center font-bold text-xs">
              U
            </div>

            <span className="font-bold text-stone-800">
              Udhi Technologies
            </span>

            <span>• GCSE Learning Platform</span>
          </div>

          <div className="flex items-center gap-6">
            <span>
              Overall mastery calculated exclusively across started topics (
              {summary.startedCount}/8)
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}