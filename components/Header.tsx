import React from 'react';
import { Student } from '../types';
import { formatExamDate, getDaysUntilExam } from '../lib/progressUtils';
import { Calendar, Award, Sparkles, BookOpen } from 'lucide-react';

interface HeaderProps {
  student: Student;
}

export const Header: React.FC<HeaderProps> = ({ student }) => {
  const formattedExamDate = formatExamDate(student.examDate);
  const examCountdown = getDaysUntilExam(student.examDate);

  return (
    <header className="w-full bg-white border-b border-stone-200/80 sticky top-0 z-30 shadow-xs" id="app-header">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          
          {/* Left: Brand + Subject Context */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0 ring-4 ring-teal-50">
              <span className="tracking-tight">U</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200/70">
                  {student.examBoard} GCSE
                </span>
                <span className="text-xs text-stone-500 font-medium flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-stone-400" />
                  {student.subject}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-stone-900 leading-tight mt-0.5">
                {student.subject} Progress Dashboard
              </h1>
            </div>
          </div>

          {/* Right: Student Profile & Exam Date */}
          <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
            <div className="flex items-center gap-2 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200/70 text-xs text-stone-700">
              <Calendar className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
              <span>
                Exam: <strong className="font-semibold text-stone-900">{formattedExamDate}</strong>
              </span>
              {examCountdown.text && (
                <>
                  <span className="hidden md:inline-block text-stone-400">•</span>
                  <span className="hidden md:inline-block text-teal-700 font-medium">
                    {examCountdown.text}
                  </span>
                </>
              )}
            </div>

            {/* Student avatar */}
            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-8 h-8 rounded-full bg-stone-900 text-stone-100 flex items-center justify-center font-semibold text-xs ring-2 ring-stone-100 shadow-xs">
                {student.name.charAt(0)}
              </div>
              <div className="text-left hidden xs:block">
                <p className="text-xs font-bold text-stone-900 leading-none">{student.name}</p>
                <p className="text-[11px] text-stone-500 leading-tight mt-0.5">Year 11 Student</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};
