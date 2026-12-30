import React from 'react';
import {
  ArrowRight,
  Calendar,
  History,
  IndianRupee,
  MapPin,
} from 'lucide-react';
import type { SearchResultItem } from '../types/company';
import { formatDate, formatINR } from '../utils/formatters';
import { HighlightText } from './HighlightText';
import { StatusBadge } from './StatusBadge';

interface CompanyCardProps {
  item: SearchResultItem;
  query: string;
  onSelect: (companyId: string) => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ item, query, onSelect }) => {
  const { company, matchSource } = item;
  const matchedOldName = matchSource === 'old_name';
  const matchedNumber = matchSource === 'company_number';

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300/90 hover:shadow-md">
      <div>
        {/* Top row: CIN + Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-medium tracking-tight ${
              matchedNumber
                ? 'border border-blue-300 bg-blue-50 text-blue-900 ring-2 ring-blue-500/15'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <HighlightText text={company.companyNumber} query={query} />
          </span>

          <StatusBadge status={company.status} />
        </div>

        {/* Company Name */}
        <h3 className="mt-3 text-base font-semibold leading-snug text-[#0A1628] group-hover:text-blue-700 transition-colors">
          <button
            type="button"
            onClick={() => onSelect(company.id)}
            className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0"
          >
            <HighlightText text={company.name} query={query} />
          </button>
        </h3>

        {/* Previous Name (when available) */}
        {company.oldName && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
            <History className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="text-slate-500">Formerly:</span>
            <span className="font-medium text-slate-700">
              <HighlightText text={company.oldName} query={query} />
            </span>
            {matchedOldName && (
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                Matched previous name
              </span>
            )}
          </div>
        )}
      </div>

      {/* Metadata Footer */}
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600 sm:grid-cols-3">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate" title={company.state}>
            {company.state}
          </span>
        </div>

        <div className="flex items-center gap-1.5 min-w-0">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate tabular-nums">{formatDate(company.incorporated)}</span>
        </div>

        <div className="col-span-2 flex items-center justify-between gap-1.5 sm:col-span-1">
          <span className="inline-flex items-center gap-1 font-medium text-slate-800 tabular-nums">
            <IndianRupee className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            {formatINR(company.paidUpCapitalInr, company.paidUpCapitalRaw).replace(/^₹/, '')}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 opacity-0 transition-opacity group-hover:opacity-100 sm:hidden">
            View <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
