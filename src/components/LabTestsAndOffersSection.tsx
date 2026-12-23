import { ArrowRight, Check, Gift, Search, TestTube2 } from 'lucide-react';
import { useState } from 'react';
import {
  FREE_HOME_COLLECTION_THRESHOLD,
  HEALTH_OFFER_SCHEMES,
  LAB_TESTS_AND_PACKAGES,
} from '../data/hospitalData';
import { LabCategory } from '../types/hospital';

interface LabTestsAndOffersSectionProps {
  onBookLabPackage: (packageId: string) => void;
}

const FILTER_OPTIONS: Array<'All' | LabCategory> = [
  'All',
  'Blood Test',
  'Health Checkup',
  'Imaging',
];

export function LabTestsAndOffersSection({
  onBookLabPackage,
}: LabTestsAndOffersSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | LabCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTests = LAB_TESTS_AND_PACKAGES.filter((item) => {
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.includes.some((inc) => inc.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <section id="lab-tests" className="bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#0E7490]">
          <TestTube2 className="h-4 w-4" />
          <span>Featured Health Checkup Schemes &amp; Complimentary Therapies</span>
        </div>

        {/* Featured Health Offer Schemes (Full Body + FREE Acupuncture Therapy, etc.) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {HEALTH_OFFER_SCHEMES.map((scheme, index) => {
            const savings = scheme.originalPrice - scheme.price;
            const isHeroOffer = index === 0;
            return (
              <article
                key={scheme.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                  isHeroOffer
                    ? 'border-[#0B2545] bg-[#0B2545] text-white shadow-md'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-900 hover:border-[#0F52BA]/40'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold ${
                        isHeroOffer ? 'text-cyan-200' : 'text-[#0E7490]'
                      }`}
                    >
                      {scheme.badgeText}
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isHeroOffer ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    >
                      Save ₹{savings.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 font-display text-2xl font-bold ${
                      isHeroOffer ? 'text-white' : 'text-[#0B2545]'
                    }`}
                  >
                    {scheme.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHeroOffer ? 'text-blue-100' : 'text-slate-600'
                    }`}
                  >
                    {scheme.description}
                  </p>

                  {/* Complimentary Benefit Highlight */}
                  <div
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 ${
                      isHeroOffer
                        ? 'border-emerald-300/30 bg-emerald-400/15 text-emerald-100'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    }`}
                  >
                    <Gift
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isHeroOffer ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    />
                    <p className="text-sm font-semibold">{scheme.complimentaryBenefit}</p>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {scheme.highlights.map((h) => (
                      <li
                        key={h}
                        className={`flex items-center gap-2 text-xs ${
                          isHeroOffer ? 'text-blue-100' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isHeroOffer ? 'text-cyan-300' : 'text-[#0E7490]'
                          }`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
                    isHeroOffer ? 'border-white/15' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-2xl font-bold tabular-nums ${
                          isHeroOffer ? 'text-white' : 'text-[#0B2545]'
                        }`}
                      >
                        ₹{scheme.price.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`font-mono text-sm line-through tabular-nums ${
                          isHeroOffer ? 'text-blue-200/70' : 'text-slate-400'
                        }`}
                      >
                        ₹{scheme.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p
                      className={`text-xs ${
                        isHeroOffer ? 'text-blue-200' : 'text-slate-500'
                      }`}
                    >
                      Pay at desk or reserve with advance deposit
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookLabPackage(scheme.linkedPackageId)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      isHeroOffer
                        ? 'bg-white text-[#0B2545] hover:bg-blue-50'
                        : 'bg-[#0F52BA] text-white hover:bg-[#0B3D8F]'
                    }`}
                  >
                    <span>Book Offer</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Blood Test & Diagnostic Rate Card */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                Pathology, Blood Test &amp; Imaging Rate Card
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Free home sample collection across Bhandup on lab orders of ₹
                {FREE_HOME_COLLECTION_THRESHOLD.toLocaleString('en-IN')} or above.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CBC, thyroid, vitamin..."
                aria-label="Search blood tests and diagnostic packages"
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2">
            {FILTER_OPTIONS.map((option) => {
              const active = categoryFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategoryFilter(option)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0B2545] text-white'
                      : 'border border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-400 hover:text-[#0B2545]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Responsive Table / Card List */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {filteredTests.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No tests matched your search. Try clearing the search box.
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {filteredTests.map((test) => (
                  <div
                    key={test.id}
                    className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#F8FAFC] sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <span className="font-semibold text-[#0E7490]">{test.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{test.sampleType}</span>
                        <span aria-hidden="true">·</span>
                        <span>Report: {test.reportTime}</span>
                        {test.fastingRequired && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-amber-700">10–12 hr fasting</span>
                          </>
                        )}
                      </div>
                      <h4 className="mt-1 font-display text-base font-bold text-[#0B2545]">
                        {test.name}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">{test.includes.join(' · ')}</p>
                      {test.freeOffer && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <Gift className="h-3.5 w-3.5 shrink-0" />
                          <span>{test.freeOffer}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="sm:text-right">
                        <p className="font-mono text-lg font-bold text-[#0B2545] tabular-nums">
                          ₹{test.price.toLocaleString('en-IN')}
                        </p>
                        {test.originalPrice && (
                          <p className="font-mono text-xs text-slate-400 line-through tabular-nums">
                            ₹{test.originalPrice.toLocaleString('en-IN')}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onBookLabPackage(test.id)}
                        className="cursor-pointer rounded-lg border border-[#0F52BA] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F52BA] whitespace-nowrap shrink-0 transition-colors hover:bg-[#0F52BA] hover:text-white"
                      >
                        Book Test
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
