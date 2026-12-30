import React from 'react';
import { RotateCcw, SearchX } from 'lucide-react';

interface EmptyStateProps {
  hasQuery: boolean;
  hasFilters: boolean;
  onClearQuery: () => void;
  onClearFilters: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  hasQuery,
  hasFilters,
  onClearQuery,
  onClearFilters,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <SearchX className="h-7 w-7" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-[#0A1628]">No companies found</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
        We couldn&apos;t find a company matching your search.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-left text-xs text-slate-600">
        <p className="font-semibold text-slate-700">Helpful suggestions:</p>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li>Check the spelling of the company name.</li>
          <li>Try a shorter company name (e.g., &ldquo;Bluepeak&rdquo;).</li>
          <li>Search using the company registration number (e.g., &ldquo;U63241&rdquo;).</li>
          <li>Try a previous company name.</li>
          <li>Remove some active state or status filters.</li>
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {hasQuery && (
          <button
            type="button"
            onClick={onClearQuery}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A1628] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#132542]"
          >
            Clear search
          </button>
        )}
        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};
