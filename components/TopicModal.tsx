import React from 'react';
import { Topic, TopicStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import { isNotStarted, getTopicStatus, formatHumanDate } from '../lib/progressUtils';
import { 
  X, 
  HelpCircle, 
  Calendar, 
  Play,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface TopicModalProps {
  topic: Topic | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TopicModal: React.FC<TopicModalProps> = ({
  topic,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !topic) return null;

  const notStarted = isNotStarted(topic);
  const status: TopicStatus = getTopicStatus(topic);
  const formattedLastStudied = formatHumanDate(topic.lastStudied);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="topic-modal-title"
    >
      <div className="relative w-full max-w-md bg-white rounded-2xl border border-stone-200 shadow-xl p-5 sm:p-6 space-y-5">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-stone-400">Topic #{topic.id}</span>
              <StatusBadge status={status} size="sm" />
              {topic.name === 'Respiration' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  Recommended Next
                </span>
              )}
            </div>
            <h3 id="topic-modal-title" className="text-xl font-extrabold text-stone-900">
              {topic.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress & Stats Summary */}
        <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">Current Standing</span>
            <span className="text-xs font-bold text-stone-900">
              {notStarted ? 'Not started' : `${topic.mastery}% Mastery`}
            </span>
          </div>

          {!notStarted ? (
            <div className="space-y-3">
              <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    status === 'strong'
                      ? 'bg-emerald-500'
                      : status === 'developing'
                      ? 'bg-sky-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${topic.mastery}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 pt-1">
                <div className="flex items-center gap-1.5 bg-white p-2.5 rounded-lg border border-stone-200/70">
                  <HelpCircle className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <div>
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Attempted</p>
                    <p className="font-bold text-stone-800">{topic.questionsAttempted} questions</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-white p-2.5 rounded-lg border border-stone-200/70">
                  <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <div>
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Last Studied</p>
                    <p className="font-bold text-stone-800">{formattedLastStudied}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-stone-500 leading-relaxed">
              This topic hasn't been started yet.
            </p>
          )}
        </div>

        {/* Modal Actions */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            {notStarted ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start topic</span>
              </>
            ) : (
              <>
                <span>Continue topic</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
