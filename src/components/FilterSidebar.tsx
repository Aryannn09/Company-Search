import React from 'react';
import { Filter, RotateCcw, X } from 'lucide-react';
import type { FilterState } from '../types/company';

interface FilterOptionCount {
  label: string;
  count: number;
}

interface FilterSidebarProps {
  availableStates: FilterOptionCount[];
  availableStatuses: FilterOptionCount[];
  filters: FilterState;
  onToggleState: (state: string) => void;
  onToggleStatus: (status: string) => void;
  onClearStates: () => void;
  onClearStatuses: () => void;
  onClearAll: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const FilterContent: React.FC<Omit<FilterSidebarProps, 'mobileOpen' | 'onCloseMobile'>> = ({
  availableStates,
  availableStatuses,
  filters,
  onToggleState,
  onToggleStatus,
  onClearStates,
  onClearStatuses,
  onClearAll,
}) => {
  const activeCount = filters.states.length + filters.statuses.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-blue-600" />
          <h2 className="text-sm font-semibold text-slate-900">Filters</h2>
          {activeCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-semibold text-white">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900 focus:outline-none focus-visible:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Company Status Filter */}
      <fieldset>
        <div className="mb-2.5 flex items-center justify-between">
          <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Company Status
          </legend>
          {filters.statuses.length > 0 && (
            <button
              type="button"
              onClick={onClearStatuses}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {availableStatuses.map(({ label, count }) => {
            const checked = filters.statuses.includes(label);
            return (
              <label
                key={label}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors ${
                  checked ? 'bg-blue-50/80 text-blue-950 font-medium' : 'text-slate-700 hover:bg-slate-100/80'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleStatus(label)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className="truncate">{label}</span>
                </span>
                <span className="ml-2 text-xs text-slate-400 tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* State Filter */}
      <fieldset className="border-t border-slate-200 pt-5">
        <div className="mb-2.5 flex items-center justify-between">
          <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            State / Jurisdiction
          </legend>
          {filters.states.length > 0 && (
            <button
              type="button"
              onClick={onClearStates}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          {availableStates.map(({ label, count }) => {
            const checked = filters.states.includes(label);
            return (
              <label
                key={label}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors ${
                  checked ? 'bg-blue-50/80 text-blue-950 font-medium' : 'text-slate-700 hover:bg-slate-100/80'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleState(label)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className="truncate">{label}</span>
                </span>
                <span className="ml-2 text-xs text-slate-400 tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
};

export const FilterSidebar: React.FC<FilterSidebarProps> = (props) => {
  const { mobileOpen, onCloseMobile, ...contentProps } = props;

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Search Filters"
        className="hidden lg:block w-72 shrink-0"
      >
        <div className="sticky top-22 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <FilterContent {...contentProps} />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Companies"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative ml-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
              <span className="text-base font-semibold text-slate-900">Filter Companies</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
              <FilterContent {...contentProps} />
            </div>
            <div className="shrink-0 border-t border-slate-200 bg-white px-4 pt-3 pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full rounded-xl bg-[#0A1628] py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#132542] active:scale-[0.99]"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
