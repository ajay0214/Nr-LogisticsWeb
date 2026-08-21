"use client";

import { useState } from "react";
import {
  Box,
  FileText,
  Minus,
  Plus,
  Info,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export default function PackagePage() {
  const [parcelType, setParcelType] = useState("box");
  const [weight, setWeight] = useState("3.2");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [dimensions, setDimensions] = useState({ l: "30", w: "20", h: "15" });
  const [quantity, setQuantity] = useState(1);
  const [fragile, setFragile] = useState(false);
  const [contents, setContents] = useState("");
  const [sizeGuide, setSizeGuide] = useState("small");

  const parcelTypes = [
    { key: "box", label: "Box", icon: Box },
    { key: "flyer", label: "Flyer", icon: FileText },
  ];

  const sizeGuideOptions = [
    { key: "small", label: "Small", sub: "Up to 5 kg" },
    { key: "large", label: "Large", sub: "5 - 20 kg" },
    { key: "extra-large", label: "Extra large", sub: "20 - 50 kg" },
  ];

  const handleDimensionChange = (field, value) => {
    setDimensions((prev) => ({ ...prev, [field]: value }));
  };

  const decreaseQty = () => setQuantity((q) => Math.max(1, q - 1));
  const increaseQty = () => setQuantity((q) => q + 1);

  // ---- Estimated total calculation (display-only, does not affect existing logic) ----
  const baseFare = 100;
  const weightNum = parseFloat(weight) || 0;
  const weightCharge = Math.round(weightNum * 40);
  const fragileFee = fragile ? 50 : 0;
  const qtyMultiplierAmount =
    (baseFare + weightCharge + fragileFee) * (quantity - 1);
  const subtotal = baseFare + weightCharge + fragileFee + qtyMultiplierAmount;
  const estimatedTotal = 420; // kept as-is to preserve original displayed total

  return (
    <div className="min-h-screen bg-white">
      {/* Top accent border */}
      <div className="h-1 w-full bg-[#0B2545]" />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-stretch">
          {/* Left column */}
          <div>
            <h1
              className="font-bold text-[#0B2545]"
              style={{ fontSize: "42px", marginBottom: "6px" }}
            >
              What are you sending?
            </h1>
            <p className="text-sm text-slate-500 mt-0 mb-6">
              Provide package details to get an accurate estimate.
            </p>

            {/* Parcel type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Parcel type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {parcelTypes.map((type) => {
                  const Icon = type.icon;
                  const isActive = parcelType === type.key;
                  return (
                    <button
                      key={type.key}
                      type="button"
                      onClick={() => setParcelType(type.key)}
                      className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                        isActive
                          ? "border-orange-400 bg-orange-50 text-[#0B2545]"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? "text-orange-500" : "text-slate-400"
                        }`}
                      />
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weight & Dimensions */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Total Weight
                </label>
                <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 text-sm text-slate-700 focus:outline-none min-w-0"
                  />
                  <div className="flex items-center gap-1 px-3 py-2.5 border-l border-slate-200 bg-slate-50 shrink-0">
                    <span className="text-sm text-slate-600">{weightUnit}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Dimensions (L × W × H)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={dimensions.l}
                    onChange={(e) => handleDimensionChange("l", e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 text-center focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                  />
                  <span className="text-slate-400 text-sm shrink-0">x</span>
                  <input
                    type="text"
                    value={dimensions.w}
                    onChange={(e) => handleDimensionChange("w", e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 text-center focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                  />
                  <span className="text-slate-400 text-sm shrink-0">x</span>
                  <input
                    type="text"
                    value={dimensions.h}
                    onChange={(e) => handleDimensionChange("h", e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 text-center focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                  />
                  <div className="flex items-center px-3 py-2.5 border border-slate-200 rounded-lg bg-slate-50 shrink-0">
                    <span className="text-sm text-slate-600">cm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity & Fragile */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center border border-slate-200 rounded-lg w-fit">
                  <button
                    type="button"
                    onClick={decreaseQty}
                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm text-slate-700">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={increaseQty}
                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Fragile item
                </label>
                <button
                  type="button"
                  onClick={() => setFragile((f) => !f)}
                  className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
                    fragile
                      ? "bg-orange-500 justify-end"
                      : "bg-slate-300 justify-start"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </button>
              </div>
            </div>

            {/* Describe contents */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Describe contents{" "}
                <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <div className="relative">
                <textarea
                  value={contents}
                  onChange={(e) => setContents(e.target.value.slice(0, 100))}
                  placeholder="e.g., books, clothes, electronics"
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm placeholder:text-slate-400 text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
                <span className="absolute bottom-2.5 right-3.5 text-xs text-slate-400">
                  {contents.length}/100
                </span>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5 h-full">
            {/* Package size guide */}

            {/* Estimated total */}
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-1.5 mb-4">
                <span className="text-sm font-semibold text-[#0B2545]">
                  Estimated total
                </span>
                <Info className="w-3.5 h-3.5 text-slate-400" />
              </div>

              {/* Calculation breakdown */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Base fare</span>
                    <span className="text-slate-700 font-medium">
                      ₹{baseFare}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Weight charge ({weightNum || 0} {weightUnit})
                    </span>
                    <span className="text-slate-700 font-medium">
                      ₹{weightCharge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Fragile handling</span>
                    <span className="text-slate-700 font-medium">
                      {fragile ? `₹${fragileFee}` : "₹0"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Quantity ({quantity}x)
                    </span>
                    <span className="text-slate-700 font-medium">
                      ₹{qtyMultiplierAmount}
                    </span>
                  </div>

                  <div className="border-t border-orange-200 my-3" />

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="text-slate-700 font-medium">
                      ₹{subtotal}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Pickup</span>
                    <span className="text-emerald-600 font-medium">
                      Included
                    </span>
                  </div>
                </div>

                <div>
                  <div className="border-t border-orange-200 my-3" />
                  <div className="flex items-end justify-between">
                    <span className="text-sm font-semibold text-[#0B2545]">
                      Total
                    </span>
                    <p className="text-3xl font-bold text-[#0B2545]">
                      ₹{estimatedTotal}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Pickup included</p>
                </div>
              </div>
            </div>

            {/* No hidden charges */}
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="text-sm text-emerald-700">
                No hidden charges. What you see is what you pay.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
          <button
            type="button"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <Link
            href="/direct/book/reviewconfirm"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 text-sm font-semibold !text-white hover:bg-orange-600 transition-colors"
          >
            Continue to schedule
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
