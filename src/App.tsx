import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CompanyRecord, FilterState, SortOption } from './types/company';
import { fetchCompanies } from './utils/csvLoader';
import {
  CompanySearchEngine,
  filterSearchResults,
  sortSearchResults,
} from './utils/searchEngine';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterSidebar } from './components/FilterSidebar';
import { SearchControlsBar } from './components/SearchControlsBar';
import { CompanyCard } from './components/CompanyCard';
import { CompanyDetailView } from './components/CompanyDetailView';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { Pagination } from './components/Pagination';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

export function App() {
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ states: [], statuses: [] });
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [pageSize, setPageSize] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  const heroInputRef = useRef<HTMLInputElement | null>(null);
  const searchSectionRef = useRef<HTMLElement | null>(null);

  const loadDataset = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const records = await fetchCompanies();
      setCompanies(records);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred while loading the dataset.';
      setLoadError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchCompanies()
      .then((records) => {
        if (!active) return;
        setCompanies(records);
        setLoadError(null);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message =
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while loading the dataset.';
        setLoadError(message);
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Global keyboard shortcut: '/' focuses the search bar when not typing in an input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (!isTyping && (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'))) {
        e.preventDefault();
        setSelectedCompanyId(null);
        setTimeout(() => {
          heroInputRef.current?.focus();
          heroInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchEngine = useMemo(() => new CompanySearchEngine(companies), [companies]);

  // Dynamic facet counts extracted directly from the loaded CSV
  const availableStates = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of companies) {
      counts.set(c.state, (counts.get(c.state) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [companies]);

  const availableStatuses = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of companies) {
      counts.set(c.status, (counts.get(c.status) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [companies]);

  const hasActiveQuery = submittedQuery.trim().length > 0;
  const hasActiveFilters = filters.states.length > 0 || filters.statuses.length > 0;
  const isShowingSuggestions = dropdownOpen && query.trim().length > 0;

  // Live autocomplete suggestions (computed from live `query` while typing)
  const liveSuggestionResults = useMemo(() => {
    if (!query.trim()) return [];
    const raw = searchEngine.search(query);
    const filtered = filterSearchResults(raw, filters);
    return sortSearchResults(filtered, 'relevance', true);
  }, [searchEngine, query, filters]);

  // Full directory results (computed from committed `submittedQuery`)
  const rawSearchResults = useMemo(
    () => searchEngine.search(submittedQuery),
    [searchEngine, submittedQuery],
  );

  const filteredResults = useMemo(
    () => filterSearchResults(rawSearchResults, filters),
    [rawSearchResults, filters],
  );

  const sortedResults = useMemo(
    () => sortSearchResults(filteredResults, sortBy, hasActiveQuery),
    [filteredResults, sortBy, hasActiveQuery],
  );

  const totalPages = Math.max(1, Math.ceil(sortedResults.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedResults = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedResults.slice(start, start + pageSize);
  }, [sortedResults, safePage, pageSize]);

  const selectedCompany = useMemo(
    () => (selectedCompanyId ? companies.find((c) => c.id === selectedCompanyId) ?? null : null),
    [companies, selectedCompanyId],
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      setSubmittedQuery('');
      setDropdownOpen(false);
      setCurrentPage(1);
    }
  };

  const handleSubmitSearch = () => {
    setSubmittedQuery(query);
    setDropdownOpen(false);
    setCurrentPage(1);
    if (query.trim()) {
      setSortBy('relevance');
    }
    setTimeout(() => {
      searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  const handleClearQuery = () => {
    setQuery('');
    setSubmittedQuery('');
    setDropdownOpen(false);
    setCurrentPage(1);
    if (sortBy === 'relevance') {
      setSortBy('name_asc');
    }
  };

  const handleSelectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setSubmittedQuery(suggestion);
    setDropdownOpen(false);
    setSortBy('relevance');
    setCurrentPage(1);
    setTimeout(() => {
      searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  const handleToggleState = (state: string) => {
    setFilters((prev) => ({
      ...prev,
      states: prev.states.includes(state)
        ? prev.states.filter((s) => s !== state)
        : [...prev.states, state],
    }));
    setCurrentPage(1);
  };

  const handleToggleStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
    setCurrentPage(1);
  };

  const handleClearStates = () => {
    setFilters((prev) => ({ ...prev, states: [] }));
    setCurrentPage(1);
  };

  const handleClearStatuses = () => {
    setFilters((prev) => ({ ...prev, statuses: [] }));
    setCurrentPage(1);
  };

  const handleClearAllFilters = () => {
    setFilters({ states: [], statuses: [] });
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigate = (section: 'home' | 'search' | 'about') => {
    setSelectedCompanyId(null);
    setTimeout(() => {
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 0);
  };

  const handleFocusSearch = () => {
    setSelectedCompanyId(null);
    setTimeout(() => {
      heroInputRef.current?.focus();
      heroInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 0);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        onNavigate={handleNavigate}
        onFocusSearch={handleFocusSearch}
        activeView={selectedCompany ? 'detail' : 'search'}
      />

      <main className="flex-1">
        {selectedCompany ? (
          <CompanyDetailView
            company={selectedCompany}
            onBack={() => {
              setSelectedCompanyId(null);
              setTimeout(() => {
                searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 0);
            }}
          />
        ) : (
          <>
            <HeroSection
              query={query}
              onQueryChange={handleQueryChange}
              onClearQuery={handleClearQuery}
              onSubmitSearch={handleSubmitSearch}
              onSelectSuggestion={handleSelectSuggestion}
              dropdownOpen={dropdownOpen}
              onDropdownOpenChange={setDropdownOpen}
              suggestions={liveSuggestionResults.slice(0, 5)}
              totalMatches={liveSuggestionResults.length}
              onSelectCompany={(id) => {
                setSubmittedQuery(query);
                setDropdownOpen(false);
                setSelectedCompanyId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              totalCompanies={companies.length}
              searchInputRef={heroInputRef}
            />

            {/* Subtle blurred backdrop overlay when autocomplete dropdown is open */}
            {isShowingSuggestions && (
              <div
                data-testid="search-backdrop"
                aria-hidden="true"
                onClick={() => setDropdownOpen(false)}
                className="fixed inset-0 z-20 bg-slate-950/20 backdrop-blur-[2px] transition-opacity duration-200"
              />
            )}

            {/* Main Search & Directory Section */}
            <section
              id="search"
              ref={searchSectionRef}
              className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
              aria-label="Company Search Directory"
            >
              {loadError ? (
                <ErrorState message={loadError} onRetry={() => void loadDataset()} />
              ) : (
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                  <FilterSidebar
                    availableStates={availableStates}
                    availableStatuses={availableStatuses}
                    filters={filters}
                    onToggleState={handleToggleState}
                    onToggleStatus={handleToggleStatus}
                    onClearStates={handleClearStates}
                    onClearStatuses={handleClearStatuses}
                    onClearAll={handleClearAllFilters}
                    mobileOpen={mobileFiltersOpen}
                    onCloseMobile={() => setMobileFiltersOpen(false)}
                  />

                  <div className="min-w-0 flex-1">
                    <SearchControlsBar
                      totalMatches={sortedResults.length}
                      totalDataset={companies.length}
                      query={submittedQuery}
                      filters={filters}
                      sortBy={hasActiveQuery || sortBy !== 'relevance' ? sortBy : 'name_asc'}
                      pageSize={pageSize}
                      onSortChange={(nextSort) => {
                        setSortBy(nextSort);
                        setCurrentPage(1);
                      }}
                      onPageSizeChange={handlePageSizeChange}
                      onRemoveState={handleToggleState}
                      onRemoveStatus={handleToggleStatus}
                      onClearAllFilters={handleClearAllFilters}
                      onOpenMobileFilters={() => setMobileFiltersOpen(true)}
                      hasActiveQuery={hasActiveQuery}
                    />

                    {isLoading ? (
                      <LoadingSkeleton />
                    ) : paginatedResults.length === 0 ? (
                      <EmptyState
                        hasQuery={hasActiveQuery}
                        hasFilters={hasActiveFilters}
                        onClearQuery={handleClearQuery}
                        onClearFilters={handleClearAllFilters}
                      />
                    ) : (
                      <>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          {paginatedResults.map((item) => (
                            <CompanyCard
                              key={item.company.id}
                              item={item}
                              query={submittedQuery}
                              onSelect={(id) => {
                                setSelectedCompanyId(id);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                            />
                          ))}
                        </div>

                        <Pagination
                          currentPage={safePage}
                          totalPages={totalPages}
                          totalItems={sortedResults.length}
                          pageSize={pageSize}
                          onPageChange={handlePageChange}
                        />
                      </>
                    )}
                  </div>
                </div>
              )}
            </section>

            <AboutSection />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
