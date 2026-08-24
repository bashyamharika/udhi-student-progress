import React from 'react';
import { ProgressSummary, TopicFilter } from '../types';
import { CheckCircle2, TrendingUp, AlertCircle, CircleDashed, Sparkles } from 'lucide-react';

interface ProgressOverviewProps {
  summary: ProgressSummary;
  activeFilter?: TopicFilter;
  onSelectFilter?: (filter: TopicFilter) => void;
}

export const ProgressOverview: React.FC<ProgressOverviewProps> = ({
  summary,
  activeFilter = 'all',
  onSelectFilter,
}) => {
  const {
    totalTopics,
    startedCount,
    notStartedCount,
    overallMastery,
    strongCount,
    developingCount,
    needsAttentionCount,
  } = summary;

  // Percentage of curriculum touched
  const syllabusStartedPct = Math.round((startedCount / totalTopics) * 100);

  // SVG Circular Gauge calculation
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallMastery / 100) * circumference;

  return (
    <section 
      aria-labelledby="progress-overview-heading" 
      className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-xs"
      id="progress-overview"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Primary Mastery Gauge */}
        <div className="flex items-center gap-5 sm:gap-6 shrink-0">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100" aria-hidden="true">
              {/* Background Track */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-stone-100"
                strokeWidth="9"
                fill="transparent"
              />
              {/* Progress Indicator */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-teal-700 transition-all duration-1000 ease-out"
                strokeWidth="9"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-none">
                {overallMastery}%
              </span>
              <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider mt-0.5">
                Mastery
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-teal-200/60">
              <Sparkles className="w-3 h-3 text-teal-700" />
              <span>Calculated from started topics</span>
            </div>
            <h2 id="progress-overview-heading" className="text-xl sm:text-2xl font-bold text-stone-900 leading-tight">
              Overall Mastery
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-sm">
              Across your <strong className="font-semibold text-stone-900">{startedCount} active topics</strong>. 
              Targeting strong performance in GCSE Biology.
            </p>
          </div>
        </div>

        {/* Center/Right: Syllabus Coverage & Topic Health Breakdown */}
        <div className="flex-1 border-t lg:border-t-0 lg:border-l border-stone-100 pt-5 lg:pt-0 lg:pl-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            {/* Metric 1: Strong */}
            <button
              type="button"
              onClick={() => onSelectFilter?.(activeFilter === 'strong' ? 'all' : 'strong')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                activeFilter === 'strong'
                  ? 'bg-emerald-50/80 border-emerald-300 ring-2 ring-emerald-500/20'
                  : 'bg-stone-50/60 border-stone-200/70 hover:bg-emerald-50/40 hover:border-emerald-200'
              }`}
              aria-label={`Filter by ${strongCount} strong topics`}
            >
              <div className="flex items-center justify-between text-xs text-stone-600 mb-1">
                <span className="font-medium">Strong</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-stone-900">{strongCount}</span>
                <span className="text-xs text-stone-500">topics</span>
              </div>
              <span className="inline-block mt-1 text-[11px] font-medium text-emerald-700">≥75% mastery</span>
            </button>

            {/* Metric 2: Developing */}
            <button
              type="button"
              onClick={() => onSelectFilter?.(activeFilter === 'developing' ? 'all' : 'developing')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                activeFilter === 'developing'
                  ? 'bg-sky-50/80 border-sky-300 ring-2 ring-sky-500/20'
                  : 'bg-stone-50/60 border-stone-200/70 hover:bg-sky-50/40 hover:border-sky-200'
              }`}
              aria-label={`Filter by ${developingCount} developing topics`}
            >
              <div className="flex items-center justify-between text-xs text-stone-600 mb-1">
                <span className="font-medium">Developing</span>
                <TrendingUp className="w-3.5 h-3.5 text-sky-600" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-stone-900">{developingCount}</span>
                <span className="text-xs text-stone-500">topics</span>
              </div>
              <span className="inline-block mt-1 text-[11px] font-medium text-sky-700">50–74% mastery</span>
            </button>

            {/* Metric 3: Needs Attention */}
            <button
              type="button"
              onClick={() => onSelectFilter?.(activeFilter === 'needs-attention' ? 'all' : 'needs-attention')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                activeFilter === 'needs-attention'
                  ? 'bg-amber-50/90 border-amber-300 ring-2 ring-amber-500/20'
                  : 'bg-stone-50/60 border-stone-200/70 hover:bg-amber-50/40 hover:border-amber-200'
              }`}
              aria-label={`Filter by ${needsAttentionCount} topics needing attention`}
            >
              <div className="flex items-center justify-between text-xs text-stone-600 mb-1">
                <span className="font-medium">Needs attention</span>
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-stone-900">{needsAttentionCount}</span>
                <span className="text-xs text-stone-500">topics</span>
              </div>
              <span className="inline-block mt-1 text-[11px] font-medium text-amber-800">&lt;50% mastery</span>
            </button>

            {/* Metric 4: Not Started */}
            <button
              type="button"
              onClick={() => onSelectFilter?.(activeFilter === 'not-started' ? 'all' : 'not-started')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                activeFilter === 'not-started'
                  ? 'bg-stone-100 border-stone-300 ring-2 ring-stone-400/20'
                  : 'bg-stone-50/60 border-stone-200/70 hover:bg-stone-100 hover:border-stone-300'
              }`}
              aria-label={`Filter by ${notStartedCount} unstarted topics`}
            >
              <div className="flex items-center justify-between text-xs text-stone-600 mb-1">
                <span className="font-medium">Not started</span>
                <CircleDashed className="w-3.5 h-3.5 text-stone-400" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-stone-900">{notStartedCount}</span>
                <span className="text-xs text-stone-500">topics</span>
              </div>
              <span className="inline-block mt-1 text-[11px] font-medium text-stone-500">0 questions</span>
            </button>

          </div>

          {/* Syllabus Progress Bar */}
          <div className="mt-4 pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-900">{startedCount} of {totalTopics} topics started</span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500">{notStartedCount} topics not started</span>
            </div>
            
            {/* Visual segmented bar */}
            <div className="flex items-center gap-1 w-full sm:w-48 h-2 rounded-full overflow-hidden bg-stone-100" role="progressbar" aria-valuenow={startedCount} aria-valuemin={0} aria-valuemax={totalTopics}>
              <div style={{ width: `${(strongCount / totalTopics) * 100}%` }} className="h-full bg-emerald-500" title={`Strong: ${strongCount}`} />
              <div style={{ width: `${(developingCount / totalTopics) * 100}%` }} className="h-full bg-sky-500" title={`Developing: ${developingCount}`} />
              <div style={{ width: `${(needsAttentionCount / totalTopics) * 100}%` }} className="h-full bg-amber-500" title={`Needs attention: ${needsAttentionCount}`} />
              <div style={{ width: `${(notStartedCount / totalTopics) * 100}%` }} className="h-full bg-stone-300" title={`Not started: ${notStartedCount}`} />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
