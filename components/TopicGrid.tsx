import React, { useState, useMemo } from 'react';
import { Topic, TopicFilter, TopicSortOption } from '../types';
import { TopicCard } from './TopicCard';
import { getTopicStatus, isNotStarted } from '../lib/progressUtils';
import { 
  Filter, 
  Search, 
  SlidersHorizontal, 
  LayoutGrid, 
  Layers,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  CircleDashed,
  RotateCcw
} from 'lucide-react';

interface TopicGridProps {
  topics: Topic[];
  recommendedTopicId?: number;
  activeFilter: TopicFilter;
  onFilterChange: (filter: TopicFilter) => void;
  onSelectTopic: (topic: Topic) => void;
}

export const TopicGrid: React.FC<TopicGridProps> = ({
  topics,
  recommendedTopicId,
  activeFilter,
  onFilterChange,
  onSelectTopic,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<TopicSortOption>('recommended');
  const [viewMode, setViewMode] = useState<'grid' | 'grouped'>('grid');

  // Count items per filter category
  const counts = useMemo(() => {
    const res = {
      all: topics.length,
      'needs-attention': 0,
      developing: 0,
      strong: 0,
      'not-started': 0,
    };
    topics.forEach((t) => {
      const status = getTopicStatus(t);
      if (status in res) {
        res[status]++;
      }
    });
    return res;
  }, [topics]);

  // Filtered & Sorted Topics
  const filteredAndSortedTopics = useMemo(() => {
    let result = [...topics];

    // 1. Text Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((t) => t.name.toLowerCase().includes(q));
    }

    // 2. Status Filter
    if (activeFilter !== 'all') {
      result = result.filter((t) => getTopicStatus(t) === activeFilter);
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === 'recommended') {
        // Place recommended topic first, then needs attention, then developing, then strong, then not started
        if (a.id === recommendedTopicId) return -1;
        if (b.id === recommendedTopicId) return 1;
        const statusOrder = { 'needs-attention': 0, 'developing': 1, 'not-started': 2, 'strong': 3 };
        const orderDiff = statusOrder[getTopicStatus(a)] - statusOrder[getTopicStatus(b)];
        if (orderDiff !== 0) return orderDiff;
        return a.id - b.id;
      }
      if (sortBy === 'mastery-asc') {
        return a.mastery - b.mastery;
      }
      if (sortBy === 'mastery-desc') {
        return b.mastery - a.mastery;
      }
      if (sortBy === 'questions') {
        return b.questionsAttempted - a.questionsAttempted;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    return result;
  }, [topics, searchQuery, activeFilter, sortBy, recommendedTopicId]);

  // Grouped topics for the 'grouped' view mode
  const groupedSections = useMemo(() => {
    const strong = topics.filter((t) => getTopicStatus(t) === 'strong');
    const developing = topics.filter((t) => getTopicStatus(t) === 'developing');
    const needsAttention = topics.filter((t) => getTopicStatus(t) === 'needs-attention');
    const notStarted = topics.filter((t) => isNotStarted(t));

    return [
      {
        key: 'needs-attention',
        title: 'Needs Attention',
        subtitle: 'Mastery under 50%',
        topics: needsAttention,
        icon: AlertCircle,
        headerClass: 'text-amber-800 bg-amber-50/70 border-amber-200',
        badge: 'Priority',
      },
      {
        key: 'developing',
        title: 'Developing Topics',
        subtitle: '50% to 74% mastery',
        topics: developing,
        icon: TrendingUp,
        headerClass: 'text-sky-800 bg-sky-50/70 border-sky-200',
        badge: 'In Progress',
      },
      {
        key: 'strong',
        title: 'Strong Mastery',
        subtitle: '75% or higher mastery',
        topics: strong,
        icon: CheckCircle2,
        headerClass: 'text-emerald-800 bg-emerald-50/70 border-emerald-200',
        badge: 'Strong',
      },
      {
        key: 'not-started',
        title: 'Not Started',
        subtitle: 'Topics not started yet',
        topics: notStarted,
        icon: CircleDashed,
        headerClass: 'text-stone-700 bg-stone-100 border-stone-200',
        badge: 'Not Started',
      },
    ];
  }, [topics]);

  const filterTabs: { id: TopicFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Topics', count: counts.all },
    { id: 'needs-attention', label: 'Needs Attention', count: counts['needs-attention'] },
    { id: 'developing', label: 'Developing', count: counts.developing },
    { id: 'strong', label: 'Strong', count: counts.strong },
    { id: 'not-started', label: 'Not Started', count: counts['not-started'] },
  ];

  return (
    <section aria-labelledby="topics-section-heading" className="space-y-4" id="topic-overview-section">
      
      {/* Controls Bar: Search, Filters & View Toggle */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 sm:p-5 shadow-xs space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 id="topics-section-heading" className="text-xl font-bold text-stone-900 tracking-tight">
              Biology Topics ({topics.length})
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Review syllabus status, mastery indicators, and individual topic progress.
            </p>
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 text-stone-800 placeholder-stone-400 transition-all"
                aria-label="Search biology topics"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs font-semibold cursor-pointer"
                  aria-label="Clear search query"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <label htmlFor="topic-sort-select" className="sr-only">
                Sort topics
              </label>
              <select
                id="topic-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as TopicSortOption)}
                className="py-1.5 pl-3 pr-8 text-xs bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 text-stone-800 cursor-pointer font-medium"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="mastery-asc">Sort: Lowest Mastery</option>
                <option value="mastery-desc">Sort: Highest Mastery</option>
                <option value="questions">Sort: Questions Done</option>
                <option value="name">Sort: Topic Name (A-Z)</option>
              </select>
            </div>

            {/* View Switcher (Grid vs Grouped) */}
            <div className="hidden sm:flex items-center bg-stone-100 p-0.5 rounded-lg border border-stone-200/80">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
                aria-label="Standard Grid view"
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'grouped'
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
                aria-label="Grouped by Status view"
                title="Grouped by Status"
              >
                <Layers className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-stone-100 pt-3">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-stone-100/80 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900'
                }`}
                aria-pressed={isActive}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-stone-700 text-stone-200' : 'bg-stone-200/80 text-stone-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Topics Content */}
      {filteredAndSortedTopics.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <CircleDashed className="w-10 h-10 text-stone-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-stone-800">No matching topics found</h3>
          <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
            Try adjusting your search query or reset the filter to view all topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onFilterChange('all');
            }}
            className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : viewMode === 'grid' || searchQuery.trim() !== '' || activeFilter !== 'all' ? (
        /* STANDARD RESPONSIVE GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAndSortedTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isRecommended={topic.id === recommendedTopicId}
              onSelect={onSelectTopic}
            />
          ))}
        </div>
      ) : (
        /* GROUPED STATUS VIEW (When Filter is 'All' and Grouped View is selected) */
        <div className="space-y-6">
          {groupedSections.map((section) => {
            if (section.topics.length === 0) return null;
            const IconComp = section.icon;

            return (
              <div key={section.key} className="space-y-3">
                <div className={`p-3.5 rounded-xl border flex items-center justify-between ${section.headerClass}`}>
                  <div className="flex items-center gap-2">
                    <IconComp className="w-4 h-4 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold tracking-tight">
                        {section.title} ({section.topics.length})
                      </h3>
                      <p className="text-[11px] opacity-80">{section.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/70 shadow-2xs">
                    {section.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {section.topics.map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      isRecommended={topic.id === recommendedTopicId}
                      onSelect={onSelectTopic}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
