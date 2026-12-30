import React from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  FileText,
  History,
  IndianRupee,
  Info,
  MapPin,
} from 'lucide-react';
import type { CompanyRecord } from '../types/company';
import { formatDate, formatINR } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';

interface CompanyDetailViewProps {
  company: CompanyRecord;
  onBack: () => void;
}

export const CompanyDetailView: React.FC<CompanyDetailViewProps> = ({ company, onBack }) => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-slide-up">
      {/* Back Navigation */}
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to search results
      </button>

      {/* Company Overview Header Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <Building2 className="h-4 w-4" />
              Company Overview
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl">
              {company.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-sm font-medium text-slate-800">
                <FileText className="h-3.5 w-3.5 text-slate-500" />
                {company.companyNumber}
              </span>
              <StatusBadge status={company.status} size="md" />
            </div>
          </div>
        </div>
      </div>

      {/* Registration & Financial Cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Registration Information */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3.5 text-base font-semibold text-[#0A1628]">
            <FileText className="h-4 w-4 text-blue-600" />
            Registration Information
          </h2>

          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">
                <History className="h-3.5 w-3.5 text-slate-400" />
                Previous Company Name
              </dt>
              <dd className="mt-1 font-medium text-slate-900">
                {company.oldName ? (
                  company.oldName
                ) : (
                  <span className="font-normal italic text-slate-500">
                    No previous name recorded
                  </span>
                )}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                State / Jurisdiction
              </dt>
              <dd className="mt-1 font-medium text-slate-900">{company.state}</dd>
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                Incorporation Date
              </dt>
              <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                {formatDate(company.incorporated)}
                {company.incorporated && (
                  <span className="ml-2 font-mono text-xs font-normal text-slate-400">
                    ({company.incorporated})
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>

        {/* Financial Information */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3.5 text-base font-semibold text-[#0A1628]">
            <IndianRupee className="h-4 w-4 text-blue-600" />
            Financial Information
          </h2>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Paid-Up Capital (INR)
            </div>
            <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A1628] tabular-nums sm:text-3xl">
              {formatINR(company.paidUpCapitalInr, company.paidUpCapitalRaw)}
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-500">Registration Number</dt>
              <dd className="font-mono font-medium text-slate-800">{company.companyNumber}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Current Status</dt>
              <dd>
                <StatusBadge status={company.status} />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Dataset Attribution Note */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-3 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
        <p>
          Record sourced directly from the FileSure 600-company CSV dataset. Displayed for
          informational reference and not as a live government registry connection.
        </p>
      </div>
    </section>
  );
};
