// app/page.jsx
// Next.js (App Router) + Tailwind CSS — single-file implementation (JSX, no TypeScript)
// Drop this in as app/page.jsx in a Next.js project with Tailwind already configured.
// No other files needed — all markup, styles (via Tailwind utility classes) and
// inline SVG illustration live right here.
"use client";
import Link from "next/link";
import { MapPin, LocateFixed } from "lucide-react";
import Image from "next/image";
import deliveryImage from "@/assets/delivery.png";
export default function Page() {
  return (
    <main className="w-full flex justify-center">
      <div className="relative w-full min-h-screen overflow-hidden px-6 py-8 md:px-14 md:py-8">
        {" "}
        {/* full background image */}
        <Image
          src={deliveryImage}
          alt=""
          fill
          priority
          className="object-cover z-0"
        />
        <div className="absolute bottom-5 left-0 right-0 z-10 text-center text-sm font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
          © 2026 NR Logistics. All Rights Reserved.
        </div>
        {/* top accent bar */}
        {/* Header + illustration */}
        {/* Main content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-[-50] mt-[-60] items-center min-h-[500px]">
          {/* Left - Heading */}
          <div className="flex flex-col justify-center mt-[-50]">
            <h1 className="text-[40px] md:text-[52px] lg:text-[64px] leading-[1.05] font-extrabold text-[#131c3a] tracking-[-1px] mb-5">
              Where should we
              <br />
              deliver today?
            </h1>

            <p className="text-[15.5px] md:text-[17px] text-[#8a90a3] max-w-[500px]">
              Fast, reliable deliveries from doorstep to doorstep.
            </p>
          </div>

          {/* Right - Delivery Form */}
          <div className="w-full max-w-[600px] lg:ml-auto">
            {/* Pickup */}
            <LocationField
              label="Pickup location"
              placeholder="Enter pickup address"
              dotColor="bg-[#ff5a1f]"
              dotRing="shadow-[0_0_0_4px_rgba(255,90,31,0.15)]"
            />

            {/* Delivery */}
            <div className="mt-4">
              <LocationField
                label="Delivery location"
                placeholder="Enter delivery address"
                dotColor="bg-[#1b2a5b]"
                dotRing="shadow-[0_0_0_4px_rgba(27,42,91,0.12)]"
              />
            </div>

            {/* Continue */}
            <Link
              href="/routelocation"
              className="w-[80%] mt-5 bg-[#ff5a1f] hover:bg-[#f04c14] !text-white border-none py-4 rounded-[14px] text-[15.5px] font-bold cursor-pointer shadow-[0_10px_24px_rgba(255,90,31,0.28)] transition-all duration-150 hover:-translate-y-px active:translate-y-0 text-center block"
            >
              Continue
            </Link>
          </div>
        </div>
        {/* Recent delivery card */}
        {/* <div className="relative z-10 bg-white border border-[#ececf3] rounded-2xl px-5 py-4.5 md:px-6 md:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-[0_2px_10px_rgba(20,30,60,0.04)]">
          <div className="flex items-center gap-3.5">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#fdece0] flex items-center justify-center flex-shrink-0">
              <TruckIcon className="w-[18px] h-[18px] text-[#ff5a1f]" />
            </div>
            <div>
              <div className="text-[13px] text-[#9a9fae] mb-0.5">
                Recent delivery
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[15px] font-bold text-[#171f39]">
                  NRL-20418
                </span>
                <span className="bg-[#eaf1ff] text-[#2f6fed] text-[11.5px] font-bold px-2.5 py-1 rounded-full">
                  In transit
                </span>
              </div>
              <div className="text-[12.5px] text-[#b2b6c2] mt-0.5">
                16 May, 2025
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-1 justify-center text-[#9a9fae] text-[12.5px] w-full md:max-w-[260px] order-3 md:order-none">
            <span className="text-[12.5px] text-[#676d80] whitespace-nowrap">
              Bengaluru
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1c2440] flex-shrink-0" />
            <span className="flex-1 h-0 border-t-2 border-dotted border-[#d9dce4]" />
            <TruckIcon className="w-[18px] h-[18px] text-[#1c2440] flex-shrink-0" />
            <span className="flex-1 h-0 border-t-2 border-dotted border-[#d9dce4]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1c2440] flex-shrink-0" />
            <span className="text-[12.5px] text-[#676d80] whitespace-nowrap">
              Pune
            </span>
          </div>

          <a
            href="#"
            className="flex items-center gap-1.5 text-[#ff5a1f] font-bold text-sm no-underline flex-shrink-0 self-end md:self-center"
          >
            Track <span>→</span>
          </a>
        </div> */}
      </div>
    </main>
  );
}

function LocationField({ label, placeholder, dotColor, dotRing }) {
  return (
    <div className="w-full">
      {/* Label */}
      <div className="flex items-center gap-2 mb-2.5">
        <span
          className={`
            w-[10px]
            h-[10px]
            rounded-full
            flex-shrink-0
            ${dotColor}
            ${dotRing}
          `}
        />

        <span className="text-[14px] font-bold text-[#1c2440]">{label}</span>
      </div>

      {/* Input Container */}
      <div
        className="
          w-[80%]
          h-[58px]
          bg-white
          border
          border-[#e1e4eb]
          rounded-[14px]
          flex
          items-center
          gap-3
          px-4
          transition-all
          duration-200
          focus-within:border-[#ff5a1f]
          focus-within:ring-2
          focus-within:ring-[#ff5a1f]/10
        "
      >
        {/* Location Icon */}
        <MapPin
          className={`
            w-[21px]
            h-[21px]
            flex-shrink-0
            ${dotColor === "bg-[#ff5a1f]" ? "text-[#ff5a1f]" : "text-[#1b2a5b]"}
          `}
          strokeWidth={2.5}
        />

        {/* Input */}
        <input
          type="text"
          placeholder={placeholder}
          className="
            flex-1
            min-w-0
            border-none
            outline-none
            bg-transparent
            text-[14px]
            text-[#1c2440]
            placeholder:text-[#b9bdc9]
          "
        />

        {/* Current Location Button */}
        <button
          type="button"
          aria-label="Use current location"
          className="
            w-[38px]
            h-[38px]
            flex-shrink-0
            rounded-[11px]
            bg-[#f4f5f8]
            flex
            items-center
            justify-center
            text-[#8f95a5]
            hover:bg-[#eceef3]
            hover:text-[#1b2a5b]
            transition-colors
          "
        >
          <LocateFixed className="w-[18px] h-[18px]" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

function TruckIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
    >
      <rect x="1" y="7" width="13" height="10" rx="1" />
      <path d="M14 10h3l3 3v4h-6z" />
      <circle cx="6" cy="19" r="1.6" />
      <circle cx="17" cy="19" r="1.6" />
    </svg>
  );
}

function DeliveryIllustration() {
  return (
    <svg
      viewBox="0 0 480 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* faint map grid background */}
      <g stroke="#e7e2da" strokeWidth={1} opacity={0.6}>
        <path d="M0 40 H480" />
        <path d="M0 90 H480" />
        <path d="M0 140 H480" />
        <path d="M0 190 H480" />
        <path d="M60 0 V260" />
        <path d="M140 0 V260" />
        <path d="M220 0 V260" />
        <path d="M300 0 V260" />
        <path d="M380 0 V260" />
      </g>

      {/* dashed route */}
      <path
        d="M300 30 C 340 60, 360 90, 380 120 S 420 160, 430 175"
        stroke="#ff5a1f"
        strokeWidth={2.5}
        strokeDasharray="6 7"
        fill="none"
      />

      {/* start pin (orange) */}
      <g transform="translate(285,10)">
        <path
          d="M15 0C7 0 0 7 0 15c0 11 15 27 15 27s15-16 15-27C30 7 23 0 15 0z"
          fill="#ff5a1f"
        />
        <circle cx="15" cy="15" r="6" fill="#ffffff" />
      </g>

      {/* package box */}
      <g transform="translate(255,75)">
        <rect x="0" y="18" width="46" height="36" rx="3" fill="#e8b183" />
        <rect x="0" y="18" width="46" height="10" fill="#d99a63" />
        <path
          d="M0 18 L23 2 L46 18"
          stroke="#c98a52"
          strokeWidth={2}
          fill="#f0c396"
        />
        <path d="M23 2 V18" stroke="#c98a52" strokeWidth={1.5} />
        <rect
          x="18"
          y="18"
          width="10"
          height="36"
          fill="#c98a52"
          opacity={0.4}
        />
      </g>

      {/* end pin (navy) */}
      <g transform="translate(415,140)">
        <path
          d="M15 0C7 0 0 7 0 15c0 11 15 27 15 27s15-16 15-27C30 7 23 0 15 0z"
          fill="#1b2a5b"
        />
        <circle cx="15" cy="15" r="6" fill="#ffffff" />
      </g>

      {/* simple trees */}
      <g transform="translate(430,190)" opacity={0.5}>
        <rect x="7" y="18" width="4" height="14" fill="#b9c2b0" />
        <circle cx="9" cy="12" r="11" fill="#c8d1bf" />
      </g>
      <g transform="translate(455,205)" opacity={0.4}>
        <rect x="6" y="14" width="3" height="10" fill="#b9c2b0" />
        <circle cx="7.5" cy="9" r="8" fill="#c8d1bf" />
      </g>

      {/* delivery van */}
      <g transform="translate(60,150)">
        <ellipse
          cx="120"
          cy="103"
          rx="150"
          ry="8"
          fill="#000000"
          opacity={0.05}
        />
        {/* van body */}
        <rect
          x="30"
          y="30"
          width="200"
          height="55"
          rx="8"
          fill="#ffffff"
          stroke="#dfe2ea"
          strokeWidth={1.5}
        />
        <path d="M30 55 h200" stroke="#dfe2ea" strokeWidth={1} />
        {/* cab */}
        <path d="M180 30 h35 a12 12 0 0 1 12 12 v43 h-47 z" fill="#1b2440" />
        <rect x="188" y="42" width="24" height="18" rx="3" fill="#a9c8e8" />
        {/* stripe */}
        <rect x="30" y="63" width="200" height="7" fill="#ff5a1f" />
        {/* logo text */}
        <text
          x="75"
          y="52"
          fontFamily="Arial, sans-serif"
          fontSize="17"
          fontWeight="800"
          fill="#1b2440"
        >
          NR
        </text>
        <path
          d="M108 40 l8 8 l-8 8 M116 40 l8 8 l-8 8"
          stroke="#ff5a1f"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* wheels */}
        <circle cx="80" cy="90" r="14" fill="#232838" />
        <circle cx="80" cy="90" r="6" fill="#c7cbd6" />
        <circle cx="200" cy="90" r="14" fill="#232838" />
        <circle cx="200" cy="90" r="6" fill="#c7cbd6" />
      </g>
    </svg>
  );
}
