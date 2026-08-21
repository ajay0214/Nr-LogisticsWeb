"use client";

import {
  Calendar,
  Package,
  User,
  ShieldCheck,
  ArrowLeft,
  Lock,
} from "lucide-react";

export default function ReviewPage() {
  const timelineItems = [
    {
      key: "from",
      icon: "dot-green",
      label: "From",
      title: "Bengaluru, Karnataka",
      sub: "Koramangala 4th Block, Bengaluru 560034",
    },
    {
      key: "to",
      icon: "dot-navy",
      label: "To",
      title: "Pune, Maharashtra",
      sub: "Baner, Pune 411045",
    },
    {
      key: "pickup",
      icon: Calendar,
      label: "Pickup",
      title: "Tomorrow, 10:00 AM – 1:00 PM",
      sub: null,
    },
    {
      key: "package",
      icon: Package,
      label: "Package",
      title: "Box · 3.2 kg · 30 × 20 × 15 cm · 1 item",
      sub: null,
    },
    {
      key: "recipient",
      icon: User,
      label: "Recipient",
      title: "Ananya Rao",
      sub: "+91 98765 43210",
    },
  ];

  const priceBreakdown = [
    { key: "subtotal", label: "Subtotal", value: "₹360" },
    { key: "protection", label: "Protection (Insured handling)", value: "₹60" },
  ];

  // Split "from"/"to" into their own row; keep the rest as the timeline
  const fromToItems = timelineItems.filter(
    (item) => item.key === "from" || item.key === "to",
  );
  const restItems = timelineItems.filter(
    (item) => item.key !== "from" && item.key !== "to",
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <h1
          className="font-bold text-[#0B2545]"
          style={{ fontSize: "42px", marginBottom: "6px" }}
        >
          Review and book
        </h1>
        <p className="text-sm text-slate-500 mt-0 mb-6">
          Please review your details before confirming your delivery.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-stretch">
          {/* Left: Timeline card */}
          <div className="border border-slate-200 rounded-xl p-6">
            {/* From / To row */}
            <div className="grid grid-cols-2 gap-4 mb-5 pb-5 border-b border-slate-100">
              {fromToItems.map((item) => (
                <div key={item.key} className="flex gap-3">
                  <div className="w-7 h-7 flex items-center justify-center shrink-0">
                    {item.icon === "dot-green" && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                    )}
                    {item.icon === "dot-navy" && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0B2545] ring-4 ring-slate-100" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                    <p className="text-sm font-semibold text-[#0B2545]">
                      {item.title}
                    </p>
                    {item.sub && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.sub}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Remaining timeline items */}
            <div className="flex flex-col">
              {restItems.map((item, index) => {
                const isLast = index === restItems.length - 1;
                return (
                  <div key={item.key} className="flex gap-4">
                    {/* Icon column with connector */}
                    <div className="flex flex-col items-center">
                      <div className="w-7 h-7 flex items-center justify-center shrink-0">
                        {typeof item.icon === "function" && (
                          <item.icon className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      {!isLast && (
                        <div className="w-px flex-1 border-l-2 border-dotted border-slate-200 my-1" />
                      )}
                    </div>

                    {/* Content */}
                    <div
                      className={`flex-1 flex items-start justify-between ${
                        isLast ? "pb-0" : "pb-5"
                      }`}
                    >
                      <div>
                        <p className="text-xs text-slate-400 mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-[#0B2545]">
                          {item.title}
                        </p>
                        {item.sub && (
                          <p className="text-xs text-slate-500 mt-0.5">
                            {item.sub}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Price card (extended to full height) */}
          <div className="border border-slate-200 rounded-xl p-6 h-full flex flex-col">
            <h3 className="text-sm font-semibold text-[#0B2545] mb-3">
              Price breakdown
            </h3>

            <div className="flex flex-col gap-2.5 mb-3">
              {priceBreakdown.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-slate-500">{row.label}</span>
                  <span className="text-sm text-slate-700">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Spacer pushes total + pickup note to the bottom, filling the extended container */}
            <div className="flex-1" />

            <div className="border-t border-dashed border-slate-200 pt-3 mb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B2545]">
                  Total
                </span>
                <span className="text-lg font-bold text-orange-500">₹420</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-600">
                Pickup included
              </span>
            </div>
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
          <button
            type="button"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            type="button"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-orange-500 text-sm font-semibold !text-white hover:bg-orange-600 transition-colors"
          >
            Confirm & book delivery
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
