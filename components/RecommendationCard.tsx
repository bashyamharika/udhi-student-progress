import React from 'react';
import { Recommendation } from '../types';
import { StatusBadge } from './StatusBadge';
import { formatHumanDate } from '../lib/progressUtils';
import { Sparkles, ArrowRight, HelpCircle, Calendar } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onContinue: (topicId: number) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  onContinue,
}) => {
  const { topic, reason } = recommendation;
  const formattedLastStudied = formatHumanDate(topic.lastStudied);

  return (
    <section 
      aria-labelledby="recommendation-heading"
      className="relative overflow-hidden rounded-2xl border-2 border-amber-200/90 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/30 p-5 sm:p-6 shadow-xs"
      id="recommended-next"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
        
        {/* Left: Recommendation Details */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-600 text-white text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Recommended Next
            </span>
            <StatusBadge status="needs-attention" size="sm" />
          </div>

          <div>
            <h3 id="recommendation-heading" className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
              {topic.name}
            </h3>
            <p className="text-sm text-stone-700 mt-1.5 leading-relaxed">
              {reason}
            </p>
          </div>

          {/* Key Topic Metrics */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600 pt-1">
            <div className="inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 rounded-lg border border-amber-200/70 shadow-2xs">
              <span className="text-stone-500 font-medium">Mastery:</span>
              <strong className="font-bold text-amber-900">{topic.mastery}%</strong>
              <div className="w-12 h-1.5 bg-amber-100 rounded-full overflow-hidden ml-1">
                <div 
                  className="h-full bg-amber-600 rounded-full" 
                  style={{ width: `${topic.mastery}%` }} 
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 rounded-lg border border-amber-200/70 shadow-2xs">
              <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-500 font-medium">Questions:</span>
              <strong className="font-bold text-stone-900">{topic.questionsAttempted} attempted</strong>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 rounded-lg border border-amber-200/70 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-500 font-medium">Last studied:</span>
              <strong className="font-bold text-stone-900">{formattedLastStudied}</strong>
            </div>
          </div>
        </div>

        {/* Right: Primary Call to Action */}
        <div className="shrink-0 flex items-center pt-2 md:pt-0">
          <button
            type="button"
            onClick={() => onContinue(topic.id)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm shadow-sm transition-all transform active:scale-98 cursor-pointer group"
            id="continue-recommended-topic-btn"
          >
            <span>Continue topic</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>

      </div>
    </section>
  );
};
