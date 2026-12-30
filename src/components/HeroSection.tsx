import React from 'react';
import { Database, Search, Sparkles, X } from 'lucide-react';

interface HeroSectionProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClearQuery: () => void;
  onSubmitSearch: () => void;
  onSelectSuggestion: (suggestion: string) => void;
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
  totalCompanies,
  searchInputRef,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearch();
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#0A1628] text-white"
    >
      {/* Subtle architectural gradient & grid treatment */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.35), transparent 45%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.2), transparent 40%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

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

          {/* Prominent Search Bar */}
          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-3xl" role="search">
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
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search by company name, old name, or CIN (e.g., Bluepeak, U63241)..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent py-3 pr-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={onClearQuery}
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
                onClick={() => onSelectSuggestion(example)}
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
