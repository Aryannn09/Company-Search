import React, { useEffect, useRef } from 'react';
import { ArrowRight, Database, History, Search, SearchX, Sparkles, X } from 'lucide-react';
import type { SearchResultItem } from '../types/company';
import { HighlightText } from './HighlightText';
import { StatusBadge } from './StatusBadge';

interface HeroSectionProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClearQuery: () => void;
  onSubmitSearch: () => void;
  onSelectSuggestion: (suggestion: string) => void;
  dropdownOpen: boolean;
  onDropdownOpenChange: (open: boolean) => void;
  suggestions: SearchResultItem[];
  totalMatches: number;
  onSelectCompany: (companyId: string) => void;
  totalCompanies: number;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

const EXAMPLE_QUERIES = [
  'Bluepeak Infra',
  'U63241',
  'Everline Foods Pvt Ltd',
  'Kaveriya Trading',
  'Chandika Textles',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  query,
  onQueryChange,
  onClearQuery,
  onSubmitSearch,
  onSelectSuggestion,
  dropdownOpen,
  onDropdownOpenChange,
  suggestions,
  totalMatches,
  onSelectCompany,
  totalCompanies,
  searchInputRef,
}) => {
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const hasQuery = query.trim().length > 0;
  const showDropdown = dropdownOpen && hasQuery;
  const visibleSuggestions = suggestions.slice(0, 5);

  // Close suggestions when tapping/clicking outside the search container
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        onDropdownOpenChange(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [onDropdownOpenChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDropdownOpenChange(false);
    onSubmitSearch();
  };

  const handlePickCompany = (companyId: string) => {
    onDropdownOpenChange(false);
    onSelectCompany(companyId);
  };

  return (
    <section
      id="home"
      className="relative z-30 border-b border-slate-200/80 bg-[#0A1628] text-white"
    >
      {/* Clipped background wrapper so the search dropdown is never clipped */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.35), transparent 45%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.2), transparent 40%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="animate-fade-slide-up text-center">
          {/* Dataset Pill */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200">
            <Database className="h-3.5 w-3.5 text-blue-400" />
            <span>
              {totalCompanies > 0
                ? `${totalCompanies.toLocaleString('en-IN')} Verified Dataset Records`
                : 'FileSure Corporate Dataset'}
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Find the Right Company.{' '}
            <span className="text-blue-400">Instantly.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Search 600 company records using company names, previous names, or registration
            numbers. Find accurate matches even when you don&apos;t remember the exact spelling.
          </p>

          {/* Prominent Search Bar + Live Autocomplete Dropdown */}
          <div ref={searchContainerRef} className="relative mx-auto mt-8 max-w-3xl">
            <form onSubmit={handleSubmit} role="search">
              <label htmlFor="hero-company-search" className="sr-only">
                Search companies by name, previous name, or registration number
              </label>
              <div className="relative flex items-center rounded-2xl border border-white/15 bg-white p-1.5 shadow-2xl shadow-blue-950/50 transition-all focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/25">
                <div className="pointer-events-none pl-3.5 pr-2 text-slate-400 sm:pl-4">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  ref={searchInputRef}
                  id="hero-company-search"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    onQueryChange(e.target.value);
                    onDropdownOpenChange(e.target.value.trim().length > 0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      onDropdownOpenChange(false);
                    }
                  }}
                  placeholder="Search by company name, old name, or CIN (e.g., Bluepeak, U63241)..."
                  autoComplete="off"
                  spellCheck={false}
                  aria-expanded={showDropdown}
                  aria-controls="hero-search-suggestions"
                  aria-autocomplete="list"
                  className="w-full bg-transparent py-3 pr-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearQuery();
                      onDropdownOpenChange(false);
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                    className="mr-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:px-6"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Live Search Suggestions Panel (only while typing, max 5 results) */}
            {showDropdown && (
              <div
                id="hero-search-suggestions"
                role="listbox"
                aria-label="Matching companies"
                className="absolute left-0 right-0 top-full z-50 mt-2 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left text-slate-900 shadow-2xl shadow-slate-950/25"
              >
                {visibleSuggestions.length === 0 ? (
                  <div className="flex items-start gap-3 px-4 py-4 text-sm text-slate-600">
                    <SearchX className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-900">No matching companies found</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Check spelling, try a shorter name, previous name, or registration number.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-2 text-xs text-slate-500">
                      <span>
                        <span className="font-semibold text-slate-800 tabular-nums">
                          {totalMatches.toLocaleString('en-IN')}
                        </span>{' '}
                        {totalMatches === 1 ? 'match' : 'matches'} found
                      </span>
                      <span>Tap to open or press Enter</span>
                    </div>

                    <ul className="max-h-[38dvh] divide-y divide-slate-100 overflow-y-auto overscroll-contain sm:max-h-72">
                      {visibleSuggestions.map(({ company, matchSource }) => (
                        <li key={company.id} role="option" aria-selected={false}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handlePickCompany(company.id)}
                            className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-blue-50/70 active:bg-blue-100/70 focus:bg-blue-50 focus:outline-none"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-[#0A1628]">
                                  <HighlightText text={company.name} query={query} />
                                </span>
                                <StatusBadge status={company.status} />
                              </div>

                              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                                <span className="font-mono text-slate-600">
                                  <HighlightText text={company.companyNumber} query={query} />
                                </span>
                                <span>·</span>
                                <span>{company.state}</span>
                              </div>

                              {company.oldName && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                                  <History className="h-3 w-3 shrink-0 text-slate-400" />
                                  <span>Formerly:</span>
                                  <span className="font-medium text-slate-700">
                                    <HighlightText text={company.oldName} query={query} />
                                  </span>
                                  {matchSource === 'old_name' && (
                                    <span className="rounded-full border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                                      Matched previous name
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                          </button>
                        </li>
                      ))}
                    </ul>

                    {totalMatches > visibleSuggestions.length && (
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          onDropdownOpenChange(false);
                          onSubmitSearch();
                        }}
                        className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                      >
                        View all {totalMatches.toLocaleString('en-IN')} matching companies
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Helpful Example Queries */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Try:
            </span>
            {EXAMPLE_QUERIES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => {
                  onDropdownOpenChange(false);
                  onSelectSuggestion(example);
                }}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-all hover:border-blue-400/50 hover:bg-blue-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
