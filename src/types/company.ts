export interface CompanyRecord {
  /** Unique internal identifier (preserves uniqueness even if CSV has duplicate numbers). */
  id: string;
  /** Raw company registration number preserved as a string. */
  companyNumber: string;
  /** Current company name. */
  name: string;
  /** Previous company name if recorded, otherwise null. */
  oldName: string | null;
  /** State of registration. */
  state: string;
  /** Raw incorporation date string (e.g. YYYY-MM-DD). */
  incorporated: string;
  /** Parsed timestamp in ms for sorting, or null if invalid. */
  incorporatedTimestamp: number | null;
  /** Company status from the dataset. */
  status: string;
  /** Parsed paid-up capital in INR, or null if unavailable/invalid. */
  paidUpCapitalInr: number | null;
  /** Raw paid-up capital string preserved from CSV. */
  paidUpCapitalRaw: string;
}

export type MatchSource = 'company_number' | 'name' | 'old_name' | 'none';

export interface SearchResultItem {
  company: CompanyRecord;
  /** Higher is more relevant. */
  relevanceScore: number;
  /** Priority tier 1 (highest) through 7 (fuzzy), or 0 when no query is active. */
  matchTier: number;
  /** Which field primarily drove the match. */
  matchSource: MatchSource;
}

export type SortOption =
  | 'relevance'
  | 'name_asc'
  | 'name_desc'
  | 'incorporated_desc'
  | 'incorporated_asc'
  | 'capital_desc'
  | 'capital_asc'
  | 'status_asc';

export interface FilterState {
  states: string[];
  statuses: string[];
}
