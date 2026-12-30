import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-[#0A1628] text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
            <ShieldCheck className="h-4 w-4 text-blue-400" />
          </div>
          <div>
            <span className="text-sm font-bold text-white">FileSure</span>
            <p className="text-xs text-slate-400">
              Corporate Company Search Platform · 600-Record Dataset
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-400">
          Dataset records are provided for informational reference and are not a live government
          database connection.
        </p>
      </div>
    </footer>
  );
};
