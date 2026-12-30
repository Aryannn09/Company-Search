import Fuse from 'fuse.js';
import type {
  CompanyRecord,
  FilterState,
  MatchSource,
  SearchResultItem,
  SortOption,
} from '../types/company';
import { normalizeAlphanumeric, normalizeText } from './formatters';

interface IndexedCompany {
  company: CompanyRecord;
  normNumber: string;
  compactNumber: string;
  normName: string;
  compactName: string;
  nameTokens: string[];
  nameSearchTokens: string[];
  normOldName: string;
  compactOldName: string;
  oldNameTokens: string[];
  oldNameSearchTokens: string[];
}

const ABBREVIATION_MAP: Record<string, string[]> = {
  pvt: ['private'],
  private: ['pvt'],
  ltd: ['limited'],
  limited: ['ltd'],
  co: ['company'],
  company: ['co'],
  corp: ['corporation'],
  corporation: ['corp'],
  intl: ['international'],
  international: ['intl'],
  mfg: ['manufacturing'],
  manufacturing: ['mfg'],
};

function withAdjacentPairs(tokens: string[]): string[] {
  if (tokens.length < 2) return tokens;
  const pairs: string[] = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    pairs.push(tokens[i] + tokens[i + 1]);
  }
  return [...tokens, ...pairs];
}

export class CompanySearchEngine {
  private readonly indexed: IndexedCompany[];
  private readonly fuse: Fuse<IndexedCompany>;

  constructor(companies: CompanyRecord[]) {
    this.indexed = companies.map((company) => {
      const normName = normalizeText(company.name);
      const normOldName = company.oldName ? normalizeText(company.oldName) : '';
      const nameTokens = normName.split(' ').filter(Boolean);
      const oldNameTokens = normOldName ? normOldName.split(' ').filter(Boolean) : [];
      return {
        company,
        normNumber: normalizeText(company.companyNumber),
        compactNumber: normalizeAlphanumeric(company.companyNumber),
        normName,
        compactName: normalizeAlphanumeric(company.name),
        nameTokens,
        nameSearchTokens: withAdjacentPairs(nameTokens),
        normOldName,
        compactOldName: company.oldName ? normalizeAlphanumeric(company.oldName) : '',
        oldNameTokens,
        oldNameSearchTokens: withAdjacentPairs(oldNameTokens),
      };
    });

    this.fuse = new Fuse(this.indexed, {
      includeScore: true,
      shouldSort: true,
      ignoreLocation: true,
      minMatchCharLength: 2,
      threshold: 0.32,
      keys: [
        { name: 'company.companyNumber', weight: 0.45 },
        { name: 'company.name', weight: 0.38 },
        { name: 'company.oldName', weight: 0.25 },
      ],
    });
  }

  /**
   * Executes ranked exact, prefix, partial, token-order, spaceless, and fuzzy search.
   */
  search(query: string): SearchResultItem[] {
    const normQuery = normalizeText(query);
    const compactQuery = normalizeAlphanumeric(query);

    if (!normQuery && !compactQuery) {
      return this.indexed.map((item) => ({
        company: item.company,
        relevanceScore: 0,
        matchTier: 0,
        matchSource: 'none',
      }));
    }

    const queryTokens = normQuery.split(' ').filter((t) => t.length > 0);
    const matchedIds = new Set<string>();
    const results: SearchResultItem[] = [];

    const addResult = (
      item: IndexedCompany,
      tier: number,
      relevanceScore: number,
      matchSource: MatchSource,
    ) => {
      if (matchedIds.has(item.company.id)) return;
      matchedIds.add(item.company.id);
      results.push({
        company: item.company,
        matchTier: tier,
        relevanceScore,
        matchSource,
      });
    };

    // Pass 1: Deterministic exact, prefix, partial, spaceless, and token-order matches
    for (const item of this.indexed) {
      // Tier 1: Exact company number
      if (
        compactQuery.length > 0 &&
        (item.normNumber === normQuery || item.compactNumber === compactQuery)
      ) {
        addResult(item, 1, 1000, 'company_number');
        continue;
      }

      // Tier 2: Exact current company name
      if (
        item.normName === normQuery ||
        (compactQuery.length >= 4 && item.compactName === compactQuery)
      ) {
        addResult(item, 2, 950, 'name');
        continue;
      }

      // Tier 3: Exact previous company name
      if (
        item.normOldName &&
        (item.normOldName === normQuery ||
          (compactQuery.length >= 4 && item.compactOldName === compactQuery))
      ) {
        addResult(item, 3, 900, 'old_name');
        continue;
      }

      // Tier 4: Current company name starts with query
      if (
        item.normName.startsWith(normQuery) ||
        (compactQuery.length >= 3 && item.compactName.startsWith(compactQuery))
      ) {
        addResult(item, 4, 850, 'name');
        continue;
      }

      // Tier 5: Previous company name starts with query
      if (
        item.normOldName &&
        (item.normOldName.startsWith(normQuery) ||
          (compactQuery.length >= 3 && item.compactOldName.startsWith(compactQuery)))
      ) {
        addResult(item, 5, 800, 'old_name');
        continue;
      }

      // Tier 6: Strong partial matches (company number, current name, old name, or all tokens in any order)
      if (
        compactQuery.length >= 2 &&
        (item.normNumber.includes(normQuery) || item.compactNumber.includes(compactQuery))
      ) {
        const prefixBonus = item.compactNumber.startsWith(compactQuery) ? 40 : 0;
        addResult(item, 6, 740 + prefixBonus, 'company_number');
        continue;
      }

      const nameSubstring =
        item.normName.includes(normQuery) ||
        (compactQuery.length >= 3 && item.compactName.includes(compactQuery));
      const nameAllTokens =
        queryTokens.length > 1 &&
        queryTokens.every((qt) => item.nameTokens.some((nt) => nt.includes(qt)));

      if (nameSubstring || nameAllTokens) {
        addResult(item, 6, nameSubstring ? 730 : 710, 'name');
        continue;
      }

      if (item.normOldName) {
        const oldSubstring =
          item.normOldName.includes(normQuery) ||
          (compactQuery.length >= 3 && item.compactOldName.includes(compactQuery));
        const oldAllTokens =
          queryTokens.length > 1 &&
          queryTokens.every((qt) => item.oldNameTokens.some((ot) => ot.includes(qt)));

        if (oldSubstring || oldAllTokens) {
          addResult(item, 6, oldSubstring ? 690 : 670, 'old_name');
          continue;
        }
      }
    }

    // Pass 2: Typo-tolerant fuzzy matching via Fuse.js (for queries >= 3 chars)
    if (compactQuery.length >= 3) {
      const fuseResults = this.fuse.search(normQuery);
      for (const hit of fuseResults) {
        const score = hit.score ?? 1;
        // Strict cutoff so weak/unrelated matches do not flood results
        if (score > 0.34) continue;

        const item = hit.item;
        if (matchedIds.has(item.company.id)) continue;

        const matchSource = this.inferFuseMatchSource(item, normQuery, compactQuery);
        const relevanceScore = Math.max(100, Math.round((1 - score) * 600));
        addResult(item, 7, relevanceScore, matchSource);
      }

      // Pass 3: Token-level & prefix-aware fuzzy fallback for spelling mistakes and incomplete words
      if (queryTokens.length >= 1) {
        const minAvgScore = queryTokens.length === 1 ? 0.8 : 0.74;
        for (const item of this.indexed) {
          if (matchedIds.has(item.company.id)) continue;
          const nameTokenScore = this.scoreTokenFuzzy(queryTokens, item.nameSearchTokens);
          const oldTokenScore =
            item.oldNameSearchTokens.length > 0
              ? this.scoreTokenFuzzy(queryTokens, item.oldNameSearchTokens)
              : 0;

          const bestScore = Math.max(nameTokenScore, oldTokenScore);
          if (bestScore >= minAvgScore) {
            const source: MatchSource = nameTokenScore >= oldTokenScore ? 'name' : 'old_name';
            addResult(item, 7, Math.round(bestScore * 550), source);
          }
        }
      }
    }

    results.sort((a, b) => {
      if (a.matchTier !== b.matchTier) return a.matchTier - b.matchTier;
      if (b.relevanceScore !== a.relevanceScore) return b.relevanceScore - a.relevanceScore;
      return a.company.name.localeCompare(b.company.name);
    });

    return results;
  }

  private inferFuseMatchSource(
    item: IndexedCompany,
    normQuery: string,
    compactQuery: string,
  ): MatchSource {
    const numberSim = this.tokenSimilarity(compactQuery, item.compactNumber.slice(0, compactQuery.length + 2));
    const nameSim = this.bestTokenSimilarity(normQuery, item.nameTokens);
    const oldSim =
      item.oldNameTokens.length > 0 ? this.bestTokenSimilarity(normQuery, item.oldNameTokens) : 0;

    if (numberSim >= 0.65 && numberSim >= nameSim && numberSim >= oldSim) {
      return 'company_number';
    }
    if (oldSim > nameSim) {
      return 'old_name';
    }
    return 'name';
  }

  private scoreTokenFuzzy(queryTokens: string[], targetTokens: string[]): number {
    if (targetTokens.length === 0) return 0;
    let total = 0;
    for (const qt of queryTokens) {
      const best = this.bestTokenSimilarity(qt, targetTokens);
      const minTokenScore = qt.length <= 2 ? 0.75 : qt.length <= 4 ? 0.62 : 0.55;
      if (best < minTokenScore) return 0;
      total += best;
    }
    return total / queryTokens.length;
  }

  private bestTokenSimilarity(queryToken: string, targetTokens: string[]): number {
    let best = 0;
    const aliases = ABBREVIATION_MAP[queryToken] ?? [];

    for (const tt of targetTokens) {
      if (aliases.includes(tt)) {
        best = Math.max(best, 0.95);
        continue;
      }

      if (tt.includes(queryToken) || queryToken.includes(tt)) {
        const ratio = Math.min(queryToken.length, tt.length) / Math.max(queryToken.length, tt.length);
        best = Math.max(best, 0.78 + 0.22 * ratio);
        continue;
      }

      const dist = levenshtein(queryToken, tt);
      const maxLen = Math.max(queryToken.length, tt.length);
      if (maxLen > 0) {
        best = Math.max(best, 1 - dist / maxLen);
      }

      // Prefix-aware fuzzy match for incomplete + misspelled words (e.g. "eletri", "eltric" -> "electricals")
      if (queryToken.length >= 3 && tt.length > queryToken.length) {
        const maxPrefixEdits = queryToken.length >= 5 ? 2 : 1;
        for (let extra = 0; extra <= 2; extra++) {
          const pLen = Math.min(tt.length, queryToken.length + extra);
          if (pLen < queryToken.length) continue;
          const prefix = tt.slice(0, pLen);
          const d = levenshtein(queryToken, prefix);
          if (d <= maxPrefixEdits) {
            best = Math.max(best, (1 - d / Math.max(queryToken.length, pLen)) * 0.92);
          }
        }
      }
    }
    return best;
  }

  private tokenSimilarity(a: string, b: string): number {
    if (!a || !b) return 0;
    const dist = levenshtein(a, b);
    const maxLen = Math.max(a.length, b.length);
    return maxLen === 0 ? 1 : 1 - dist / maxLen;
  }
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
    }
  }
  return dp[m][n];
}

/**
 * Applies selected state and status filters to search results.
 */
export function filterSearchResults(
  results: SearchResultItem[],
  filters: FilterState,
): SearchResultItem[] {
  const hasStateFilter = filters.states.length > 0;
  const hasStatusFilter = filters.statuses.length > 0;
  if (!hasStateFilter && !hasStatusFilter) return results;

  const stateSet = new Set(filters.states);
  const statusSet = new Set(filters.statuses);

  return results.filter((item) => {
    if (hasStateFilter && !stateSet.has(item.company.state)) return false;
    if (hasStatusFilter && !statusSet.has(item.company.status)) return false;
    return true;
  });
}

/**
 * Sorts search results according to the selected sort option.
 */
export function sortSearchResults(
  results: SearchResultItem[],
  sortBy: SortOption,
  hasActiveQuery: boolean,
): SearchResultItem[] {
  const effectiveSort = sortBy === 'relevance' && !hasActiveQuery ? 'name_asc' : sortBy;
  const copy = [...results];

  copy.sort((a, b) => {
    switch (effectiveSort) {
      case 'relevance': {
        if (a.matchTier !== b.matchTier) return a.matchTier - b.matchTier;
        if (b.relevanceScore !== a.relevanceScore) return b.relevanceScore - a.relevanceScore;
        return a.company.name.localeCompare(b.company.name);
      }
      case 'name_asc':
        return a.company.name.localeCompare(b.company.name);
      case 'name_desc':
        return b.company.name.localeCompare(a.company.name);
      case 'incorporated_desc': {
        const ta = a.company.incorporatedTimestamp ?? -Infinity;
        const tb = b.company.incorporatedTimestamp ?? -Infinity;
        return tb !== ta ? tb - ta : a.company.name.localeCompare(b.company.name);
      }
      case 'incorporated_asc': {
        const ta = a.company.incorporatedTimestamp ?? Infinity;
        const tb = b.company.incorporatedTimestamp ?? Infinity;
        return ta !== tb ? ta - tb : a.company.name.localeCompare(b.company.name);
      }
      case 'capital_desc': {
        const ca = a.company.paidUpCapitalInr ?? -Infinity;
        const cb = b.company.paidUpCapitalInr ?? -Infinity;
        return cb !== ca ? cb - ca : a.company.name.localeCompare(b.company.name);
      }
      case 'capital_asc': {
        const ca = a.company.paidUpCapitalInr ?? Infinity;
        const cb = b.company.paidUpCapitalInr ?? Infinity;
        return ca !== cb ? ca - cb : a.company.name.localeCompare(b.company.name);
      }
      case 'status_asc': {
        const cmp = a.company.status.localeCompare(b.company.status);
        return cmp !== 0 ? cmp : a.company.name.localeCompare(b.company.name);
      }
    }
  });

  return copy;
}
