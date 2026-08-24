import React from 'react';
import { Topic, TopicStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import { isNotStarted, getTopicStatus, formatHumanDate } from '../lib/progressUtils';
import { 
  Calendar, 
  HelpCircle, 
  ArrowRight, 
  Play, 
  Sparkles, 
  BookOpen 
} from 'lucide-react';

interface TopicCardProps {
  topic: Topic;
  isRecommended?: boolean;
  onSelect: (topic: Topic) => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  isRecommended = false,
  onSelect,
}) => {
  const notStarted = isNotStarted(topic);
  const status: TopicStatus = getTopicStatus(topic);
  const formattedLastStudied = formatHumanDate(topic.lastStudied);

  // Status-based progress bar and accent styling
  const getProgressBarColor = (st: TopicStatus) => {
    switch (st) {
      case 'strong':
        return 'bg-emerald-500';
      case 'developing':
        return 'bg-sky-500';
      case 'needs-attention':
        return 'bg-amber-500';
      default:
        return 'bg-stone-300';
    }
  };

  const getStatusBorderColor = (st: TopicStatus, recommended: boolean) => {
    if (recommended) {
      return 'border-amber-300 ring-2 ring-amber-400/20 bg-amber-50/20';
    }
    switch (st) {
      case 'strong':
        return 'border-stone-200/90 hover:border-emerald-300 hover:shadow-sm';
      case 'developing':
        return 'border-stone-200/90 hover:border-sky-300 hover:shadow-sm';
      case 'needs-attention':
        return 'border-stone-200/90 hover:border-amber-300 hover:shadow-sm';
      case 'not-started':
        return 'border-dashed border-stone-300/90 bg-stone-50/40 hover:border-stone-400 hover:bg-stone-50/80';
    }
  };

  return (
    <article
      id={`topic-card-${topic.id}`}
      className={`group relative rounded-2xl border bg-white p-5 transition-all duration-200 flex flex-col justify-between ${getStatusBorderColor(
        status,
        isRecommended
      )}`}
    >
      {/* Top section: Header, Status badge & Name */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusBadge status={status} size="sm" />
            {isRecommended && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-200">
                <Sparkles className="w-3 h-3 text-amber-700" />
                Recommended Next
              </span>
            )}
          </div>
          
          <span className="text-[11px] font-semibold text-stone-400 tracking-wider">
            #{topic.id.toString().padStart(2, '0')}
          </span>
        </div>

        <h3 className="text-lg font-bold text-stone-900 tracking-tight group-hover:text-teal-900 transition-colors">
          {topic.name}
        </h3>

        {/* Content for Started vs Not-Started Topics */}
        {notStarted ? (
          /* NOT STARTED STATE */
          <div className="mt-4 pt-1 space-y-3">
            <p className="text-xs text-stone-500 leading-relaxed">
              This topic hasn't been started yet.
            </p>
          </div>
        ) : (
          /* STARTED TOPIC STATE */
          <div className="mt-3.5 space-y-3.5">
            {/* Mastery percentage and Progress bar */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-stone-500 font-medium">Topic Mastery</span>
                <span className="font-extrabold text-stone-900 text-sm">
                  {topic.mastery}%
                </span>
              </div>
              
              <div 
                className="w-full h-2 rounded-full bg-stone-100 overflow-hidden" 
                role="progressbar" 
                aria-valuenow={topic.mastery} 
                aria-valuemin={0} 
                aria-valuemax={100}
                aria-label={`${topic.name} mastery ${topic.mastery}%`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getProgressBarColor(
                    status
                  )}`}
                  style={{ width: `${Math.max(topic.mastery, 4)}%` }}
                />
              </div>
            </div>

            {/* Metadata metrics: Questions attempted & Last studied */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-100/90 flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Attempted</p>
                  <p className="text-xs font-bold text-stone-800 truncate">{topic.questionsAttempted} Qs</p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-100/90 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Last Studied</p>
                  <p className="text-xs font-bold text-stone-800 truncate">{formattedLastStudied}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Action Footer */}
      <div className="mt-5 pt-3.5 border-t border-stone-100 flex items-center justify-between">
        {notStarted ? (
          <button
            type="button"
            onClick={() => onSelect(topic)}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs transition-colors cursor-pointer shadow-2xs"
            aria-label={`Start topic ${topic.name}`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Start topic →</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSelect(topic)}
            className="w-full inline-flex items-center justify-between py-2 px-3 rounded-lg text-stone-700 hover:text-stone-900 hover:bg-stone-100 font-semibold text-xs transition-all cursor-pointer group/btn"
            aria-label={`Review details for ${topic.name}`}
          >
            <span className="flex items-center gap-1.5 text-stone-700">
              <BookOpen className="w-3.5 h-3.5 text-stone-500" />
              <span>{isRecommended ? 'Continue topic' : 'Review topic'}</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover/btn:text-stone-900 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        )}
      </div>
    </article>
  );
};
