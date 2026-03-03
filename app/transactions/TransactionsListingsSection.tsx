"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import AccentPill from "@/app/components/AccentPill";

const LOAN_TYPES = [
  "all recent",
  "30-year rental",
  "fix & flip",
  "ground-up",
  "stabilized bridge",
  "other",
] as const;

type LoanType = (typeof LOAN_TYPES)[number];

type LoanTypeWithoutAll = Exclude<LoanType, "all recent">;

interface TransactionListing {
  /** Unique Iron ID that maps to CSV row and image filename prefix */
  id: string;
  loanType: LoanTypeWithoutAll;
  city: string;
  state: string;
  baseLoan: string;
  imagePath: string;
  numericBaseLoan: number;
}

function mapCsvLoanTypeToTabType(raw: string): LoanTypeWithoutAll | null {
  const normalized = raw.trim().toLowerCase();

  if (normalized === "30-year rental loan") return "30-year rental";
  if (normalized === "fix and flip") return "fix & flip";
  if (normalized === "ground up construction") return "ground-up";
  if (normalized === "stabilized bridge") return "stabilized bridge";
  if (normalized === "other") return "other";

  return null;
}

function extractCityState(address: string): { city: string; state: string } {
  // Address format: "... , City, ST ZIP"
  const parts = address.split(",");
  if (parts.length < 3) {
    return { city: "", state: "" };
  }

  const cityPart = parts[parts.length - 2].trim();
  const stateZipPart = parts[parts.length - 1].trim();
  const state = stateZipPart.split(" ")[0] || "";

  return { city: cityPart, state };
}

function parseCsv(text: string): TransactionListing[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length <= 1) return [];

  const [, ...dataLines] = lines;

  const listings: TransactionListing[] = [];

  for (const line of dataLines) {
    const cols: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        inQuotes = !inQuotes;
        continue;
      }

      if (char === "," && !inQuotes) {
        cols.push(current);
        current = "";
      } else {
        current += char;
      }
    }
    cols.push(current);

    if (cols.length < 6) continue;

    const ironId = cols[0].trim();
    const address = cols[1].trim();
    const baseLoanRaw = cols[3].trim().replace(/^"|"$/g, "");
    const loanTypeRaw = cols[5].trim();

    const mappedLoanType = mapCsvLoanTypeToTabType(loanTypeRaw);
    if (!mappedLoanType) continue;

    const { city, state } = extractCityState(address);
    const numericBaseLoan = Number(baseLoanRaw.replace(/,/g, ""));

    listings.push({
      id: ironId,
      loanType: mappedLoanType,
      city,
      state,
      baseLoan: `$${baseLoanRaw}`,
      imagePath: `/images/transactions/${ironId}_best.webp`,
      numericBaseLoan,
    });
  }

  // Sort descending by base loan amount so all views share the same ordering
  return listings.sort((a, b) => b.numericBaseLoan - a.numericBaseLoan);
}

function TransactionsTabs({
  activeTab,
  onChange,
}: {
  activeTab: LoanType;
  onChange: (tab: LoanType) => void;
}) {
  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20">
      <div className="flex flex-wrap gap-3 justify-center">
        {LOAN_TYPES.map((tab) => {
          const isActive = tab === activeTab;
          const label = tab === "all recent" ? "ALL RECENT" : tab.toUpperCase();

          return (
            <button
              key={tab}
              type="button"
              onClick={() => onChange(tab)}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold tracking-wide uppercase border transition-colors duration-200 ${
                isActive
                  ? "bg-primary-blue text-white border-primary-blue"
                  : "bg-white text-neutral-black border-neutral-gray-300 hover:bg-neutral-gray-50"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TransactionCard({ listing }: { listing: TransactionListing }) {
  const cityState = `${listing.city}, ${listing.state}`;
  const badgeLabel = listing.loanType.toUpperCase();

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-gray-100">
        <Image
          src={listing.imagePath}
          alt={cityState}
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-5">
        <div className="mb-3 inline-flex">
          <span className="px-3 py-1 text-eyebrow text-neutral-black border border-neutral-gray-900 rounded-full">
            {badgeLabel}
          </span>
        </div>
        <p className="text-body-sm font-medium text-neutral-gray-900 mb-1">{cityState}</p>
        <p className="text-display-sm text-neutral-black mb-1">{listing.baseLoan}</p>
      </div>
    </article>
  );
}

export default function TransactionsListingsSection() {
  const [activeTab, setActiveTab] = useState<LoanType>("all recent");
  const [listings, setListings] = useState<TransactionListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/transactions/filtered_deals.csv");
        if (!res.ok) {
          throw new Error(`Failed to load CSV (${res.status})`);
        }
        const text = await res.text();
        const parsed = parseCsv(text);
        if (!cancelled) {
          setListings(parsed);
        }
      } catch (e) {
        if (!cancelled) {
          setError("Unable to load transactions right now.");
          console.error(e);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredListings = useMemo(() => {
    if (listings.length === 0) return [];

    if (activeTab === "all recent") {
      return listings;
    }

    return listings.filter((listing) => listing.loanType === activeTab);
  }, [activeTab, listings]);

  return (
    <section className="w-full py-12 lg:py-20 bg-neutral-gray-50">
      <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20">
        <div className="mb-8">
          <AccentPill eyebrow="TRANSACTIONS" />
          <h2 className="text-display-md mb-3 mt-4">Transactions</h2>
          <p className="text-body-md text-neutral-gray-700 max-w-2xl">
            A snapshot of our most recent loan originations across markets, strategies, and structures.
          </p>
        </div>

        <TransactionsTabs activeTab={activeTab} onChange={setActiveTab} />

        {isLoading ? (
          <p className="mt-10 text-body-sm text-neutral-gray-500">Loading transactions…</p>
        ) : error ? (
          <p className="mt-10 text-body-sm text-red-600">{error}</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredListings.map((listing) => (
              <TransactionCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

