import React from 'react';
import { ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import type { FilterState, SortOption } from '../types/company';

interface SearchControlsBarProps {
  totalMatches: number;
  totalDataset: number;
  query: string;
  filters: FilterState;
  sortBy: SortOption;
  pageSize: number;
  onSortChange: (sort: SortOption) => void;
  onPageSizeChange: (size: number) => void;
  onRemoveState: (state: string) => void;
  onRemoveStatus: (status: string) => void;
  onClearAllFilters: () => void;
  onOpenMobileFilters: () => void;
  hasActiveQuery: boolean;
}

export const SearchControlsBar: React.FC<SearchControlsBarProps> = ({
  totalMatches,
  totalDataset,
  query,
  filters,
  sortBy,
  pageSize,
  onSortChange,
  onPageSizeChange,
  onRemoveState,
  onRemoveStatus,
  onClearAllFilters,
  onOpenMobileFilters,
  hasActiveQuery,
}) => {
  const activeFilterCount = filters.states.length + filters.statuses.length;

  return (
    <div className="mb-5 space-y-3">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Result count + mobile filter trigger */}
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm text-slate-600">
            Showing{' '}
            <span className="font-semibold text-slate-900 tabular-nums">
              {totalMatches.toLocaleString('en-IN')}
            </span>{' '}
            of{' '}
            <span className="font-medium text-slate-700 tabular-nums">
              {totalDataset.toLocaleString('en-IN')}
            </span>{' '}
            companies
            {query.trim() && (
              <span className="ml-1 text-slate-500">
                for &ldquo;<span className="font-medium text-slate-800">{query.trim()}</span>&rdquo;
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600" />
            Filters
            {activeFilterCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Right: Sort & Page Size */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <label htmlFor="sort-select" className="text-xs font-medium text-slate-500">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {hasActiveQuery && <option value="relevance">Relevance</option>}
              <option value="name_asc">Company Name (A–Z)</option>
              <option value="name_desc">Company Name (Z–A)</option>
              <option value="incorporated_desc">Incorporated (Newest)</option>
              <option value="incorporated_asc">Incorporated (Oldest)</option>
              <option value="capital_desc">Paid-up Capital (High–Low)</option>
              <option value="capital_asc">Paid-up Capital (Low–High)</option>
              <option value="status_asc">Company Status</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="page-size-select" className="text-xs font-medium text-slate-500">
              Per page:
            </label>
            <select
              id="page-size-select"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Pills */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Active filters:</span>
          {filters.statuses.map((status) => (
            <button
              key={`status-${status}`}
              type="button"
              onClick={() => onRemoveStatus(status)}
              className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100"
            >
              <span>Status: {status}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          {filters.states.map((state) => (
            <button
              key={`state-${state}`}
              type="button"
              onClick={() => onRemoveState(state)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              <span>State: {state}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAllFilters}
            className="text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline ml-1"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
