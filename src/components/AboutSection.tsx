import React from 'react';
import { CheckCircle2, Database, Search, Sliders } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Ranked Multi-Tier Search',
      description:
        'Prioritizes exact registration numbers, current names, and previous names before partial, word-order, and typo-tolerant fuzzy matches.',
    },
    {
      icon: CheckCircle2,
      title: 'Previous-Name Resolution',
      description:
        'Automatically searches historical company names and clearly flags when a match was discovered via a prior corporate name.',
    },
    {
      icon: Sliders,
      title: 'Dynamic Jurisdiction & Status Filters',
      description:
        'Filter seamlessly across all states and company statuses extracted directly from the FileSure dataset.',
    },
    {
      icon: Database,
      title: '600-Record Single Source of Truth',
      description:
        'Every record, registration number, incorporation date, and paid-up capital figure is loaded directly from the supplied CSV.',
    },
  ];

  return (
    <section id="about" className="border-t border-slate-200/80 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            About FileSure
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl">
            Built for Accurate Corporate Discovery
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            FileSure combines deterministic corporate-identifier matching with calibrated fuzzy
            search so analysts, legal teams, and researchers can locate companies even with
            incomplete or misspelled queries.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A1628] text-blue-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-3.5 text-sm font-semibold text-[#0A1628]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
