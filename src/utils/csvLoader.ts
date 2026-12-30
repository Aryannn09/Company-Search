import Papa from 'papaparse';
import type { CompanyRecord } from '../types/company';
import { parseDateTimestamp } from './formatters';

interface RawCsvRow {
  company_number?: string;
  name?: string;
  old_name?: string;
  state?: string;
  incorporated?: string;
  status?: string;
  paid_up_capital_inr?: string;
}

const REQUIRED_COLUMNS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
] as const;

/**
 * Parses the FileSure CSV text into validated CompanyRecord objects without altering
 * original registration numbers, dates, or company names.
 */
export function parseCompaniesCsv(csvText: string): CompanyRecord[] {
  if (!csvText || !csvText.trim()) {
    throw new Error('Company dataset is empty.');
  }

  const parsed = Papa.parse<RawCsvRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  if (parsed.errors.length > 0 && parsed.data.length === 0) {
    throw new Error(`Failed to parse company dataset: ${parsed.errors[0].message}`);
  }

  const fields = parsed.meta.fields ?? [];
  const missingColumns = REQUIRED_COLUMNS.filter((col) => !fields.includes(col));
  if (missingColumns.length > 0) {
    throw new Error(`Dataset is missing required columns: ${missingColumns.join(', ')}`);
  }

  return parsed.data.map((row, index): CompanyRecord => {
    const companyNumber = typeof row.company_number === 'string' ? row.company_number.trim() : '';
    const name = typeof row.name === 'string' ? row.name.trim() : '';
    const oldNameRaw = typeof row.old_name === 'string' ? row.old_name.trim() : '';
    const state = typeof row.state === 'string' ? row.state.trim() : '';
    const incorporated = typeof row.incorporated === 'string' ? row.incorporated.trim() : '';
    const status = typeof row.status === 'string' ? row.status.trim() : '';
    const paidUpCapitalRaw =
      typeof row.paid_up_capital_inr === 'string' ? row.paid_up_capital_inr.trim() : '';

    const numericCapital =
      paidUpCapitalRaw !== '' && /^-?\d+(\.\d+)?$/.test(paidUpCapitalRaw)
        ? Number(paidUpCapitalRaw)
        : null;

    return {
      id: `${companyNumber || 'ROW'}-${index}`,
      companyNumber: companyNumber || 'Not recorded',
      name: name || 'Unnamed Company',
      oldName: oldNameRaw.length > 0 ? oldNameRaw : null,
      state: state || 'Unknown',
      incorporated,
      incorporatedTimestamp: parseDateTimestamp(incorporated),
      status: status || 'Unknown',
      paidUpCapitalInr:
        numericCapital !== null && Number.isFinite(numericCapital) ? numericCapital : null,
      paidUpCapitalRaw,
    };
  });
}

/**
 * Loads the 600-company CSV dataset from the public data directory.
 */
export async function fetchCompanies(url = '/data/companies.csv'): Promise<CompanyRecord[]> {
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Unable to load company dataset (HTTP ${response.status}).`);
  }
  const csvText = await response.text();
  const records = parseCompaniesCsv(csvText);
  if (records.length === 0) {
    throw new Error('Company dataset loaded, but contained zero records.');
  }
  return records;
}
