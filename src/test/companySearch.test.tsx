import fs from 'node:fs';
import path from 'node:path';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { parseCompaniesCsv } from '../utils/csvLoader';
import { formatDate, formatINR } from '../utils/formatters';
import {
  CompanySearchEngine,
  filterSearchResults,
  sortSearchResults,
} from '../utils/searchEngine';
import App from '../App';

const CSV_PATH = path.resolve(__dirname, '../../public/data/companies.csv');
const RAW_CSV = fs.readFileSync(CSV_PATH, 'utf-8');

describe('FileSure 600-Company Dataset', () => {
  const companies = parseCompaniesCsv(RAW_CSV);

  it('loads exactly 600 records without losing any row', () => {
    expect(companies).toHaveLength(600);
  });

  it('maps all required columns accurately and preserves registration numbers as strings', () => {
    const first = companies[0];
    expect(first.companyNumber).toBe('U63241UP2023PTC100000');
    expect(first.name).toBe('Chandika Textiles Private Limited');
    expect(first.oldName).toBeNull();
    expect(first.state).toBe('Uttar Pradesh');
    expect(first.incorporated).toBe('2023-07-22');
    expect(first.status).toBe('Strike Off');
    expect(first.paidUpCapitalInr).toBe(14200000);

    const fourth = companies[3];
    expect(fourth.companyNumber).toBe('U91543WB1991PTC100411');
    expect(fourth.name).toBe('Quillon Agro India Private Limited');
    expect(fourth.oldName).toBe('Everline Foods Pvt Ltd');
  });

  it('formats INR in Indian numbering system and dates cleanly', () => {
    expect(formatINR(15000000)).toBe('₹1,50,00,000');
    expect(formatINR(14200000)).toBe('₹1,42,00,000');
    expect(formatINR(200000)).toBe('₹2,00,000');
    expect(formatDate('2023-07-22')).toBe('22 Jul 2023');
    expect(formatDate('invalid-date')).toBe('invalid-date');
  });
});

describe('CompanySearchEngine', () => {
  const companies = parseCompaniesCsv(RAW_CSV);
  const engine = new CompanySearchEngine(companies);

  it('returns all 600 companies when query is empty', () => {
    expect(engine.search('')).toHaveLength(600);
    expect(engine.search('   ')).toHaveLength(600);
  });

  it('prioritizes exact company number and supports case-insensitive & partial numbers', () => {
    const exact = engine.search('U63241UP2023PTC100000');
    expect(exact[0].company.companyNumber).toBe('U63241UP2023PTC100000');
    expect(exact[0].matchTier).toBe(1);
    expect(exact[0].matchSource).toBe('company_number');

    const lower = engine.search('u63241up2023ptc100000');
    expect(lower[0].company.companyNumber).toBe('U63241UP2023PTC100000');

    const partial = engine.search('U63241');
    expect(partial.some((r) => r.company.companyNumber === 'U63241UP2023PTC100000')).toBe(true);
  });

  it('performs case-insensitive exact and partial company name searches', () => {
    const exactUpper = engine.search('BLUEPEAK INFRA INDIA LIMITED');
    const exactLower = engine.search('bluepeak infra india limited');
    expect(exactUpper[0].company.name).toBe('Bluepeak Infra India Limited');
    expect(exactLower[0].company.name).toBe('Bluepeak Infra India Limited');
    expect(exactLower[0].matchTier).toBe(2);

    const partial = engine.search('Bluepeak Infra');
    expect(partial.length).toBeGreaterThanOrEqual(2);
    expect(partial[0].company.name).toContain('Bluepeak Infra');
  });

  it('matches previous company names and flags matchSource as old_name', () => {
    const results = engine.search('Everline Foods Pvt Ltd');
    expect(results.length).toBeGreaterThanOrEqual(1);
    expect(results[0].company.name).toBe('Quillon Agro India Private Limited');
    expect(results[0].company.oldName).toBe('Everline Foods Pvt Ltd');
    expect(results[0].matchSource).toBe('old_name');
    expect(results[0].matchTier).toBe(3);
  });

  it('handles typos, missing spaces, and swapped word order without flooding', () => {
    const typo = engine.search('Bluepaek Infra');
    expect(typo.some((r) => r.company.name.includes('Bluepeak Infra'))).toBe(true);

    const spaceless = engine.search('bluepeakinfra');
    expect(spaceless.some((r) => r.company.name.includes('Bluepeak Infra'))).toBe(true);

    const swapped = engine.search('Trading Kaveriya');
    expect(swapped.some((r) => r.company.name.includes('Kaveriya Trading'))).toBe(true);

    const nonsense = engine.search('zzzznonexistentxyz999');
    expect(nonsense).toHaveLength(0);
  });

  it('handles incomplete and misspelled multi-word queries like "blue peak eletri" without unrelated noise', () => {
    const eletric = engine.search('blue peak eletric');
    expect(eletric.length).toBeGreaterThanOrEqual(2);
    expect(eletric.every((r) => r.company.name.toLowerCase().includes('bluepeak electricals'))).toBe(true);

    const eletri = engine.search('blue peak eletri');
    expect(eletri.length).toBeGreaterThanOrEqual(2);
    expect(eletri.every((r) => r.company.name.toLowerCase().includes('bluepeak electricals'))).toBe(true);

    const elctri = engine.search('bluepeak elctri');
    expect(elctri.some((r) => r.company.name.includes('Bluepeak Electricals'))).toBe(true);

    for (const variant of ['blue peak eltric', 'blue peak elctric', 'blue peak electrc', 'bluepeak eltric']) {
      const res = engine.search(variant);
      expect(res.length).toBeGreaterThanOrEqual(2);
      expect(res.every((r) => r.company.name.toLowerCase().includes('bluepeak electricals'))).toBe(true);
    }

    const chandka = engine.search('chandka textl');
    expect(chandka.some((r) => r.company.name.includes('Chandika Textiles'))).toBe(true);

    const quilon = engine.search('quilon agr');
    expect(quilon.some((r) => r.company.name.includes('Quillon Agro'))).toBe(true);

    const noisySecondWord = engine.search('blue peak zzzzzz');
    expect(noisySecondWord).toHaveLength(0);
  });

  it('generalizes spelling mistakes, transpositions, missing/extra letters, and incomplete words across all 600 companies and previous names', () => {
    // Missing letters + incomplete word
    const sahyadriya = engine.search('sahyadrya health');
    expect(sahyadriya.length).toBeGreaterThan(0);
    expect(sahyadriya.every((r) => r.company.name.toLowerCase().includes('sahyadriya healthcare'))).toBe(true);

    const girnar = engine.search('girnr inf');
    expect(girnar.some((r) => r.company.name.includes('Girnar Infra'))).toBe(true);

    // Extra letters + incomplete word
    const kaveriya = engine.search('kaveriyya tradin');
    expect(kaveriya.some((r) => r.company.name.includes('Kaveriya Trading'))).toBe(true);

    // Swapped/transposed characters + incomplete word
    const falconry = engine.search('flaconry softw');
    expect(falconry.some((r) => r.company.name.includes('Falconry Software'))).toBe(true);

    const chandika = engine.search('chandiak textl');
    expect(chandika.some((r) => r.company.name.includes('Chandika Textiles'))).toBe(true);

    const zephyrus = engine.search('zpehyrus chem');
    expect(zephyrus.some((r) => r.company.name.includes('Zephyrus Chemicals'))).toBe(true);

    // Merged & split words with incomplete second word
    const merged = engine.search('jaldharaagro limtd');
    expect(merged.some((r) => r.company.name.includes('Jaldhara Agro'))).toBe(true);

    const split = engine.search('jal dhara food');
    expect(split.some((r) => r.company.name.includes('Jaldhara Foods'))).toBe(true);

    // Misspelled & incomplete previous company name (old_name)
    const oldNameTypo = engine.search('harborly electri');
    expect(
      oldNameTypo.some(
        (r) =>
          r.company.oldName === 'Harbourly Electricals Private Limited' &&
          r.matchSource === 'old_name',
      ),
    ).toBe(true);

    const oldNameTypo2 = engine.search('manthn steel pvt');
    expect(
      oldNameTypo2.some(
        (r) => r.company.oldName === 'Manthan Steels Pvt Ltd' && r.matchSource === 'old_name',
      ),
    ).toBe(true);

    // Unrelated queries must return zero results
    expect(engine.search('kaveriya zzzzzz')).toHaveLength(0);
    expect(engine.search('quantum blockchain xyzz')).toHaveLength(0);
  });

  it('handles shortened corporate words (pvt/ltd) and multi-token typos like "devgir hemicls prvtr"', () => {
    const devgiriTypo = engine.search('devgir hemicls prvtr');
    expect(devgiriTypo.length).toBeGreaterThan(0);
    expect(
      devgiriTypo.every((r) => r.company.name.toLowerCase().includes('devgiri chemicals')),
    ).toBe(true);

    const devgiriAbbrev = engine.search('devgiri chem pvt ltd');
    expect(devgiriAbbrev.some((r) => r.company.name.includes('Devgiri Chemicals Private Limited'))).toBe(
      true,
    );

    // Bidirectional abbreviation in old_name ("Everline Foods Pvt Ltd" <-> "private limited")
    const oldNameFull = engine.search('everline foods private limited');
    expect(
      oldNameFull.some(
        (r) => r.company.oldName === 'Everline Foods Pvt Ltd' && r.matchSource === 'old_name',
      ),
    ).toBe(true);

    const oldNameAbbrev = engine.search('harbourly elec pvt ltd');
    expect(
      oldNameAbbrev.some(
        (r) =>
          r.company.oldName === 'Harbourly Electricals Private Limited' &&
          r.matchSource === 'old_name',
      ),
    ).toBe(true);

    // Unrelated third word must still return 0 results
    expect(engine.search('devgir hemicls xxxxx')).toHaveLength(0);
  });
});

describe('Filters and Sorting', () => {
  const companies = parseCompaniesCsv(RAW_CSV);
  const engine = new CompanySearchEngine(companies);

  it('combines search query with state and status filters', () => {
    const searched = engine.search('Chemicals');
    const filtered = filterSearchResults(searched, {
      states: ['Maharashtra'],
      statuses: ['Active'],
    });
    expect(filtered.length).toBeGreaterThan(0);
    for (const item of filtered) {
      expect(item.company.state).toBe('Maharashtra');
      expect(item.company.status).toBe('Active');
    }
  });

  it('sorts by capital descending and incorporation date descending', () => {
    const all = engine.search('');
    const byCap = sortSearchResults(all, 'capital_desc', false);
    expect((byCap[0].company.paidUpCapitalInr ?? 0) >= (byCap[1].company.paidUpCapitalInr ?? 0)).toBe(
      true,
    );

    const byDate = sortSearchResults(all, 'incorporated_desc', false);
    expect(
      (byDate[0].company.incorporatedTimestamp ?? 0) >=
        (byDate[1].company.incorporatedTimestamp ?? 0),
    ).toBe(true);
  });
});

describe('App UI Integration', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads 600 companies, searches, opens detail view, and preserves state on back', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => RAW_CSV,
      }),
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/600 Verified Dataset Records/i)).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText(/Search by company name, old name, or CIN/i);
    fireEvent.change(input, { target: { value: 'U63241UP2023PTC100000' } });

    await waitFor(() => {
      expect(screen.getAllByText('Chandika Textiles Private Limited').length).toBeGreaterThan(0);
    });

    fireEvent.click(screen.getAllByText('Chandika Textiles Private Limited')[0]);

    await waitFor(() => {
      expect(screen.getByText('No previous name recorded')).toBeInTheDocument();
      expect(screen.getByText('₹1,42,00,000')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Back to search results/i }));

    await waitFor(() => {
      const restoredInput = screen.getByPlaceholderText(
        /Search by company name, old name, or CIN/i,
      ) as HTMLInputElement;
      expect(restoredInput.value).toBe('U63241UP2023PTC100000');
    });
  });

  it('displays error state with retry when CSV fails to load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Unable to Load Company Dataset')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Retry Loading/i })).toBeInTheDocument();
    });
  });

  it('shows live autocomplete suggestions immediately below search bar and handles mobile filter drawer', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => RAW_CSV,
      }),
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/600 Verified Dataset Records/i)).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText(/Search by company name, old name, or CIN/i);

    // Typing "Blue" shows live suggestions listbox (max 5 results) with subtle backdrop overlay
    fireEvent.change(input, { target: { value: 'Blue' } });
    await waitFor(() => {
      const listbox = screen.getByRole('listbox', { name: /Matching companies/i });
      expect(listbox).toBeInTheDocument();
      expect(within(listbox).getAllByRole('option').length).toBeLessThanOrEqual(5);
      expect(screen.getByTestId('search-backdrop')).toBeInTheDocument();
    });

    // Clicking the backdrop closes the dropdown and returns to the normal page
    fireEvent.click(screen.getByTestId('search-backdrop'));
    await waitFor(() => {
      expect(screen.queryByRole('listbox', { name: /Matching companies/i })).not.toBeInTheDocument();
      expect(screen.queryByTestId('search-backdrop')).not.toBeInTheDocument();
    });

    // Typing again and clicking Search closes the dropdown and displays the full search results below
    fireEvent.change(input, { target: { value: 'Blue' } });
    fireEvent.click(screen.getByRole('button', { name: /^Search$/i }));
    await waitFor(() => {
      expect(screen.queryByRole('listbox', { name: /Matching companies/i })).not.toBeInTheDocument();
      expect(screen.getByLabelText('Company Search Directory')).toBeInTheDocument();
    });

    // Typing previous name shows "Matched previous name" in suggestions
    fireEvent.change(input, { target: { value: 'Everline Foods Pvt Ltd' } });
    await waitFor(() => {
      const listbox = screen.getByRole('listbox', { name: /Matching companies/i });
      expect(listbox).toHaveTextContent('Quillon Agro India Private Limited');
      expect(listbox).toHaveTextContent('Matched previous name');
    });

    // Typing nonsense shows sensible no-match message in suggestions
    fireEvent.change(input, { target: { value: 'zzzznonexistent999' } });
    await waitFor(() => {
      const listbox = screen.getByRole('listbox', { name: /Matching companies/i });
      expect(listbox).toHaveTextContent('No matching companies found');
    });

    // Clear search
    fireEvent.click(screen.getByRole('button', { name: /Clear search query/i }));

    // Open mobile filter drawer and verify Apply Filters + close button
    fireEvent.click(screen.getByRole('button', { name: /Filters/i }));
    const dialog = screen.getByRole('dialog', { name: /Filter Companies/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Close filters/i })).toBeInTheDocument();
    const applyBtn = screen.getByRole('button', { name: /Apply Filters/i });
    expect(applyBtn).toBeInTheDocument();
    fireEvent.click(applyBtn);
    expect(screen.queryByRole('dialog', { name: /Filter Companies/i })).not.toBeInTheDocument();
  });
});
