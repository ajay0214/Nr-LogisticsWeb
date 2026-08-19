"use client";

import React, { useState, useRef } from "react";
import {
  resolveStatus,
  COLOR_CLASSES,
  CARRIER_BADGE,
} from "../constants/trackingConstants";
import Link from "next/link";

const IconSearch = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.5}
      d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
    />
  </svg>
);
const IconPackage = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
    />
  </svg>
);
const IconTruck = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM18.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"
    />
  </svg>
);
const IconCheck = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.5}
      d="M5 13l4 4L19 7"
    />
  </svg>
);
const IconMapPin = () => (
  <svg
    className="w-3.5 h-3.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
    />
  </svg>
);
const IconClock = () => (
  <svg
    className="w-3.5 h-3.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" strokeWidth={2} />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 6v6l4 2"
    />
  </svg>
);
const IconWarning = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
    />
  </svg>
);
const IconArrowRight = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 18l6-6-6-6"
    />
  </svg>
);
const IconX = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

// -----------------------------------------------------------------------
// Stored tracking data (used to resolve a search instead of calling the
// remote API). Keyed by OrderNumber (uppercased) so lookups are
// case-insensitive.
// -----------------------------------------------------------------------
const STORED_TRACKING_DATA = {
  RecordID: "42",
  CompanyID: "1",
  OrderNumber: "NRF0000029",
  OrderStatus: "delivered",
  SenderName: "Ned ",
  SenderContact: "7896542530",
  SenderAddress: "Tuticorin",
  ReceiverName: "Parker",
  ReceiverContact: "9638527410",
  ReceiverAddress: "Tanjavoure\n",
  PickupFranchiseID: "1",
  PickupFranchiseName: "Branch Coimbatore",
  DeliveryPincode: "781006",
  DeliveryFranchiseID: "1",
  DeliveryFranchiseName: "NR Logistics Guwahati",
  DeliveryFranchiseAddress: "House No. 12, GS Road",
  PackageType: "box",
  Length: "150.00",
  Breadth: "140.00",
  Height: "90.00",
  ActualWeight: "3.00",
  VolumetricWeight: "10.00",
  ChargeableWeight: "10.00",
  ShippingMode: "surface",
  RecommendedMode: "surface",
  PaymentMode: "prepaid",
  BaseShippingCharge: "60.00",
  FuelSurcharge: "0.00",
  GSTPercent: "18.00",
  GSTAmount: "10.80",
  TotalShippingAmount: "70.80",
  CreatedDateTime: "2026-08-11 10:39:41",
  UpdatedDateTime: "2026-08-13 02:26:42",
  Source: "offline",
  ReferenceID: "1",
  SourceAssignedBy: "18",
  SourceAssignedDateTime: "2026-08-11 10:39:54",
  SourcePickedBy: "18",
  SourcePickedDateTime: "2026-08-11 10:43:17",
  SourceHubArrivedBy: "22",
  SourceHubArrivedDateTime: "2026-08-11 10:44:09",
  DispatchBy: null,
  DispatchDateTime: null,
  TransitBy: "18",
  TransitDateTime: "2026-08-11 10:45:42",
  DestinationHubBy: "22",
  DestinationHubDateTime: "2026-08-11 10:45:56",
  DeliveryAssignedBy: "18",
  DeliveryAssignedDateTime: "2026-08-11 10:46:09",
  OutForDeliveryBy: "18",
  OutForDeliveryDateTime: "2026-08-11 10:46:37",
  DeliveredBy: "18",
  DeliveredDateTime: "2026-08-11 10:46:45",
  SLNO: 1,
};

function formatDateTime(dateStr, timeStr) {
  if (!dateStr) return { date: "N/A", time: "" };
  try {
    const raw = timeStr ? `${dateStr} ${timeStr}` : dateStr;
    const d = new Date(raw.replace(/(\d{2})-(\d{2})-(\d{4})/, "$3-$2-$1"));
    if (isNaN(d.getTime())) return { date: dateStr, time: timeStr || "" };
    return {
      date: d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      time: d.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
  } catch {
    return { date: dateStr, time: timeStr || "" };
  }
}

function StatusBadge({ status }) {
  const resolved = resolveStatus(status);
  const colors = COLOR_CLASSES[resolved.color] || COLOR_CLASSES.gray;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text} ring-1 ${colors.ring}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${colors.dot} ${resolved.color === "green" ? "animate-pulse" : ""}`}
      />
      {resolved.label}
    </span>
  );
}

function CheckpointNode({ checkpoint, isLatest, isLast }) {
  const eventLabel =
    checkpoint.instructions ||
    checkpoint.event ||
    checkpoint.status ||
    checkpoint.description ||
    "Shipment Update";
  const resolved = resolveStatus(checkpoint.status || eventLabel);
  const colors = COLOR_CLASSES[resolved.color] || COLOR_CLASSES.gray;
  const location =
    checkpoint.location || checkpoint.office || checkpoint.city || "N/A";

  const { date, time } = checkpoint.timestamp
    ? formatDateTime(checkpoint.timestamp)
    : formatDateTime(
        checkpoint.date || checkpoint.event_date,
        checkpoint.time || checkpoint.event_time,
      );

  return (
    <div className="flex gap-4 group">
      {/* Timeline spine */}
      <div className="flex flex-col items-center">
        <div
          className={`
          relative z-10 flex items-center justify-center
          w-10 h-10 rounded-full ring-2 transition-all duration-300
          ${
            isLatest
              ? `${colors.dot} ring-offset-2 ${colors.ring} shadow-lg`
              : "bg-white ring-gray-200 group-hover:ring-gray-300"
          }
        `}
        >
          {isLatest ? (
            <span className="text-white">
              <IconCheck />
            </span>
          ) : (
            <span className={`w-3 h-3 rounded-full ${colors.dot} opacity-70`} />
          )}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-gray-200 to-gray-100 my-1 min-h-[2rem]" />
        )}
      </div>

      {/* Checkpoint card */}
      <div
        className={`
        flex-1 mb-6 p-4 rounded-xl border transition-all duration-200
        ${
          isLatest
            ? `${colors.bg} shadow-sm`
            : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"
        }
      `}
      >
        {/* Event label + badge */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <p
            className={`font-semibold text-sm ${isLatest ? colors.text : "text-gray-800"}`}
          >
            {eventLabel}
          </p>
          {isLatest && <StatusBadge status={checkpoint.status || eventLabel} />}
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <IconMapPin />
            {location}
          </span>
          {date && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <IconClock />
              {date}
              {time ? ` · ${time}` : ""}
            </span>
          )}
        </div>

        {/* Remarks (if any) */}
        {checkpoint.remarks && (
          <p className="mt-1.5 text-xs text-gray-400 italic">
            {checkpoint.remarks}
          </p>
        )}
      </div>
    </div>
  );
}
function CarrierBadge({ carrier }) {
  const cfg = CARRIER_BADGE[carrier] || CARRIER_BADGE.default;

  return (
    <span
      className="
        inline-flex items-center gap-1.5
        px-3 py-1
        rounded-full
        text-xs font-semibold
        ring-1
        bg-[#6AB04C]/10
        text-[#4E8F3A]
        ring-[#6AB04C]/30
      "
      title={`Carrier: ${cfg.label}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#6AB04C]" />
      Carrier: {cfg.label}
    </span>
  );
}

function SummaryCard({ data, trackingNumber }) {
  const rawStatus = data.currentStatus || data.status || "";
  const deliveryLabel = rawStatus
    ? rawStatus.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Tracking...";

  const instructions = data.instructions || null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
      {/* Header strip */}
      <div className="bg-gradient-to-br from-[#162858] via-[#203778] to-[#2B4A96] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white opacity-90">
            <IconPackage />
          </span>
          <div>
            <p className="text-white text-xs font-medium uppercase tracking-wider">
              Consignment No.
            </p>

            <p className="text-white font-bold text-lg font-mono tracking-widest">
              {trackingNumber}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white ring-1 ring-white/30">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          {deliveryLabel}
        </span>
      </div>

      {/* Carrier badge + instructions bar */}
      <div className="px-6 py-3 border-b border-gray-100 flex flex-wrap items-center gap-3">
        <CarrierBadge carrier={data.carrier} />
        {instructions && (
          <span className="text-xs text-gray-500 italic">
            ℹ️ {instructions}
          </span>
        )}
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-gray-100">
        {[
          { label: "Origin Office", value: data.origin || "N/A" },
          { label: "Delivery Point", value: data.destination || "N/A" },
          { label: "Article Type", value: data.articleType || "N/A" },
          {
            label: "Booked On",
            value: data.bookedOn
              ? new Date(data.bookedOn).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "N/A",
          },
        ].map(({ label, value }) => (
          <div key={label} className="px-4 py-3">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium mb-0.5">
              {label}
            </p>
            <p className="text-sm font-semibold text-gray-800 truncate">
              {value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrackShipment() {
  const [query, setQuery] = useState("");
  const [carrier, setCarrier] = useState("auto"); // auto | indiapost | delhivery
  const [delhiveryType, setDelhiveryType] = useState("b2c"); // b2c | b2b — only used when carrier==='delhivery'
  const [uiState, setUiState] = useState("idle"); // idle | loading | success | error
  const [result, setResult] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  const inputRef = useRef(null);

  const effectiveCarrier =
    carrier === "delhivery"
      ? delhiveryType === "b2b"
        ? "delhivery-b2b"
        : "delhivery"
      : carrier;
  const handleTrack = async (e) => {
    e?.preventDefault();

    setUiState("loading");
    setResult(null);
    setErrMsg("");

    try {
      const normalizedQuery = query.trim().toUpperCase();

      if (normalizedQuery !== STORED_TRACKING_DATA.OrderNumber.toUpperCase()) {
        throw new Error("No tracking information found for this number.");
      }

      const raw = STORED_TRACKING_DATA;

      // Build the checkpoint trail from the *By / *DateTime fields on the
      // raw record, in chronological order.
      const rawCheckpoints = [
        {
          key: "SourceAssigned",
          label: "Pickup Assigned",
          location: raw.PickupFranchiseName,
        },
        {
          key: "SourcePicked",
          label: "Picked Up",
          location: raw.PickupFranchiseName,
        },
        {
          key: "SourceHubArrived",
          label: "Arrived at Origin Hub",
          location: raw.PickupFranchiseName,
        },
        {
          key: "Dispatch",
          label: "Dispatched",
          location: raw.PickupFranchiseName,
        },
        {
          key: "Transit",
          label: "In Transit",
          location: raw.PickupFranchiseName,
        },
        {
          key: "DestinationHub",
          label: "Arrived at Destination Hub",
          location: raw.DeliveryFranchiseName,
        },
        {
          key: "DeliveryAssigned",
          label: "Out for Delivery Assigned",
          location: raw.DeliveryFranchiseName,
        },
        {
          key: "OutForDelivery",
          label: "Out for Delivery",
          location: raw.DeliveryFranchiseName,
        },
        {
          key: "Delivered",
          label: "Delivered",
          location: raw.DeliveryFranchiseName,
        },
      ]
        .filter((cp) => raw[`${cp.key}DateTime`])
        .map((cp) => {
          const [d, t] = raw[`${cp.key}DateTime`].split(" ");
          return {
            status: cp.key === "Delivered" ? "delivered" : cp.label,
            event: cp.label,
            location: cp.location || "N/A",
            timestamp: `${d} ${t || ""}`.trim(),
          };
        });

      const data = {
        ...raw,
        trackingNumber: raw.OrderNumber,
        currentStatus: raw.OrderStatus,
        status: raw.OrderStatus,
        carrier: "indiapost",
        origin: raw.PickupFranchiseName,
        destination: raw.DeliveryFranchiseName,
        articleType: raw.PackageType,
        bookedOn: raw.CreatedDateTime,
        checkpoints: rawCheckpoints,
      };

      console.log("Order Tracking Response:", data);

      setResult(data);
      setUiState("success");
    } catch (error) {
      console.error("Order Tracking Error:", error);

      setErrMsg(error.message || "Unable to fetch tracking information.");

      setUiState("error");
    }
  };

  const handleReset = () => {
    setUiState("idle");
    setResult(null);
    setErrMsg("");
    setQuery("");
    setCarrier("auto");
    setDelhiveryType("b2c");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleTrack(e);
  };

  const checkpoints = result?.checkpoints || result?.tracking_details || [];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#162858] via-[#203778] to-[#2B4A96]">
        {" "}
        <Link
          href="/rate-calculator"
          className="absolute top-5 right-5 sm:top-6 sm:right-8 z-20 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
            <line x1="8" y1="6" x2="16" y2="6"></line>
            <line x1="16" y1="14" x2="16" y2="18"></line>
            <path d="M16 10h.01"></path>
            <path d="M12 10h.01"></path>
            <path d="M8 10h.01"></path>
            <path d="M12 14h.01"></path>
            <path d="M8 14h.01"></path>
            <path d="M12 18h.01"></path>
            <path d="M8 18h.01"></path>
          </svg>
          Rate Calculator
        </Link>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#E63946]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-16 w-56 h-56 bg-blue-500/10 rounded-full blur-2xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/[0.02] rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/80 text-xs font-medium tracking-wider uppercase">
              Multi-Carrier Tracking
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Track Your{" "}
            <span className="bg-gradient-to-r from-[#E63946] to-[#ff6b6b] bg-clip-text text-transparent">
              Shipment
            </span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg mb-10 max-w-xl mx-auto">
            Enter your consignment number for real-time delivery updates from
            India Post or Delhivery.
          </p>

          <div className="flex justify-center gap-6 mb-3">
            {[
              { id: "auto", label: "Auto-Detect" },
              { id: "indiapost", label: "India Post" },
              { id: "delhivery", label: "Delhivery" },
            ].map((opt) => (
              <label
                key={opt.id}
                className="flex items-center gap-2 cursor-pointer group select-none"
              >
                <input
                  type="radio"
                  name="carrier"
                  value={opt.id}
                  checked={carrier === opt.id}
                  onChange={() => setCarrier(opt.id)}
                  className="sr-only"
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    carrier === opt.id
                      ? "border-[#6AB04C] bg-[#6AB04C]/10"
                      : "border-white/30 group-hover:border-white/60"
                  }`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full bg-[#6AB04C] shadow-sm transition-transform duration-150 ${
                      carrier === opt.id ? "scale-100" : "scale-0"
                    }`}
                  />
                </div>
                <span
                  className={`text-sm font-medium transition-colors duration-200 ${
                    carrier === opt.id
                      ? "text-white"
                      : "text-white/60 group-hover:text-white/80"
                  }`}
                >
                  {opt.label}
                </span>
              </label>
            ))}
          </div>

          <div
            className="flex justify-center mb-6 overflow-hidden transition-all duration-300"
            style={{
              maxHeight: carrier === "delhivery" ? "60px" : "0px",
              opacity: carrier === "delhivery" ? 1 : 0,
            }}
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2">
              <span className="text-white/50 text-xs font-medium mr-1">
                Service:
              </span>
              {[
                { id: "b2c", label: "B2C", desc: "Consumer parcel (waybill)" },
                { id: "b2b", label: "B2B", desc: "Freight / LR number" },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-1.5 cursor-pointer group select-none"
                  title={opt.desc}
                >
                  <input
                    type="radio"
                    name="delhiveryType"
                    value={opt.id}
                    checked={delhiveryType === opt.id}
                    onChange={() => setDelhiveryType(opt.id)}
                    className="sr-only"
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      delhiveryType === opt.id
                        ? "border-[#E63946] bg-[#E63946]/20"
                        : "border-white/30 group-hover:border-white/60"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-[#E63946] transition-transform duration-150 ${
                        delhiveryType === opt.id ? "scale-100" : "scale-0"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold transition-colors duration-200 ${
                      delhiveryType === opt.id
                        ? "text-white"
                        : "text-white/50 group-hover:text-white/70"
                    }`}
                  >
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleTrack}
            className="flex gap-0 max-w-xl mx-auto"
            role="search"
            aria-label="Track your shipment"
          >
            <div className="relative flex-1">
              <input
                ref={inputRef}
                id="tracking-number-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                onKeyDown={handleKeyDown}
                placeholder={
                  carrier === "indiapost"
                    ? "e.g. RM019388105IN"
                    : carrier === "delhivery" && delhiveryType === "b2b"
                      ? "e.g. 220110457 (LR number)"
                      : carrier === "delhivery"
                        ? "e.g. 56254010000092 (waybill)"
                        : "Enter your tracking number"
                }
                maxLength={30}
                autoComplete="off"
                spellCheck={false}
                disabled={uiState === "loading"}
                className="
                  w-full h-14 pl-5 pr-4
                  bg-white/95 backdrop-blur-sm
                  rounded-l-xl rounded-r-none
                  border-0 outline-none
                  text-gray-800 font-mono font-semibold text-base tracking-widest
                  placeholder:text-gray-400 placeholder:font-sans placeholder:font-normal placeholder:tracking-normal
                  disabled:opacity-60 transition-all
                  focus:ring-2 focus:ring-[#E63946]/50 focus:ring-inset
                "
                aria-label="Tracking number"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Clear input"
                >
                  <IconX />
                </button>
              )}
            </div>

            <button
              id="track-button"
              type="submit"
              disabled={uiState === "loading" || !query.trim()}
              className="
                h-14 px-6 sm:px-8
bg-gradient-to-r from-[#6AB04C] to-[#4E8F3A]
               hover:from-[#4E8F3A] hover:to-[#36752A]
                text-white font-bold text-sm
                rounded-r-xl rounded-l-none
                border-0 outline-none cursor-pointer
                flex items-center gap-2
                transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-lg shadow-[#E63946]/30
                active:scale-95
              "
              aria-label="Track shipment"
            >
              {uiState === "loading" ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span className="hidden sm:inline">Tracking...</span>
                </>
              ) : (
                <>
                  <IconSearch />
                  <span className="hidden sm:inline">Track</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {uiState === "idle" && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E63946]/10 to-[#E63946]/5 flex items-center justify-center mx-auto mb-5 border border-[#E63946]/10">
              <span className="text-[#E63946]">
                <IconTruck />
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Enter a Tracking Number
            </h2>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              Type your consignment number above and click{" "}
              <strong>Track</strong> to see real-time delivery checkpoints.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto text-center">
              {[
                {
                  step: "1",
                  label: "Enter number",
                  desc: "Paste your consignment ID",
                },
                {
                  step: "2",
                  label: "We fetch data",
                  desc: "Live from India Post API",
                },
                {
                  step: "3",
                  label: "View timeline",
                  desc: "Every checkpoint, in order",
                },
              ].map(({ step, label, desc }) => (
                <div key={step} className="flex flex-col items-center gap-1">
                  <span className="w-8 h-8 rounded-full bg-[#E63946]/10 text-[#E63946] font-bold text-sm flex items-center justify-center">
                    {step}
                  </span>
                  <p className="text-xs font-semibold text-gray-700">{label}</p>
                  <p className="text-[10px] text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {uiState === "loading" && (
          <div className="animate-pulse space-y-4">
            <div className="h-28 bg-gray-200 rounded-2xl" />
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3.5 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {uiState === "error" && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4 items-start">
            <span className="text-red-500 flex-shrink-0 mt-0.5">
              <IconWarning />
            </span>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800 mb-1">
                Tracking Failed
              </h3>
              <p className="text-sm text-red-600 mb-4">{errMsg}</p>
              <button
                id="retry-track-button"
                onClick={handleReset}
                className="
                  inline-flex items-center gap-1.5 text-sm font-semibold
                  text-[#E63946] hover:text-[#c1121f] transition-colors
                "
              >
                <span>Try again</span>
                <IconArrowRight />
              </button>
            </div>
          </div>
        )}

        {uiState === "success" && result && (
          <div>
            <SummaryCard data={result} trackingNumber={result.trackingNumber} />

            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Shipment Timeline
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  {checkpoints.length} checkpoint
                  {checkpoints.length !== 1 ? "s" : ""} · most recent first
                </p>
              </div>
              <button
                id="new-search-button"
                onClick={handleReset}
                className="
                  text-xs font-semibold text-[#203778]
                  hover:text-[#3867d6] flex items-center gap-1
                  transition-colors
                "
              >
                <IconSearch />
                New Search
              </button>
            </div>

            {checkpoints.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-sm">No checkpoint details available yet.</p>
                <p className="text-xs mt-1">
                  India Post may not have scanned this item yet.
                </p>
              </div>
            ) : (
              <div id="tracking-timeline" className="relative">
                {checkpoints.map((cp, idx) => (
                  <CheckpointNode
                    key={idx}
                    checkpoint={cp}
                    isLatest={idx === checkpoints.length - 1}
                    isLast={idx === checkpoints.length - 1}
                  />
                ))}
              </div>
            )}

            {/* <div className="mt-6 text-center text-xs text-gray-400 border-t border-gray-100 pt-4">
              {result?.trackingType === "B2B"
                ? "Data sourced from Delhivery B2B LTL Clients API (LR tracking)"
                : result?.carrier === "delhivery"
                  ? "Data sourced from Delhivery Partner API"
                  : "Data sourced from India Post via CEPT Customer Integration API"}{" "}
              ·{" "}
              <span className="font-medium text-gray-500">
                Fetched{" "}
                {new Date().toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div> */}
          </div>
        )}
      </main>
    </div>
  );
}
