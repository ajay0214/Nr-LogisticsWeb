"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Check } from "lucide-react";

export default function Titleheader({
  user = { name: "Samuel", initials: "SR" },
}) {
  const pathname = usePathname();

  // -----------------------------------------
  // Main navigation
  // -----------------------------------------
  const navLinks = [
    {
      key: "book",
      label: "Book a delivery",
      href: "/direct",
    },
    {
      key: "track",
      label: "Track order",
      href: "/direct/track",
    },
    {
      key: "support",
      label: "Support",
      href: "/direct/support",
    },
  ];

  // -----------------------------------------
  // Booking steps
  // -----------------------------------------
  const steps = [
    {
      key: "route",
      label: "Route",
      href: "/routelocation",
    },
    {
      key: "package",
      label: "Package",
      href: "/direct/book/package",
    },
    {
      key: "schedule",
      label: "Schedule",
      href: "/direct/book/schedule",
    },
    {
      key: "review",
      label: "Review",
      href: "/direct/book/reviewconfirm",
    },
  ];

  // -----------------------------------------
  // Check whether current page is booking flow
  // -----------------------------------------
  const isBookingFlow =
    pathname === "/routelocation" || pathname.startsWith("/direct/book");

  // -----------------------------------------
  // Find current booking step
  // -----------------------------------------
  const currentStepIndex = steps.findIndex((step) =>
    pathname.startsWith(step.href),
  );

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] bg-[#0B2545] px-6 flex items-center">
      {" "}
      {/* =====================================================
          LEFT SIDE - LOGO
      ====================================================== */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2">
        <Link href="/" className="flex items-center gap-1 select-none">
          <span className="text-white font-bold text-lg tracking-wide">
            NR LOGISTICS
          </span>

          <span className="text-orange-500 font-bold text-lg leading-none">
            &raquo;
          </span>
        </Link>
      </div>
      {/* =====================================================
          CENTER - NORMAL NAVIGATION
          Shows on /direct, /direct/track, /direct/support
      ====================================================== */}
      {!isBookingFlow && (
        <nav
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            hidden
            md:flex
            items-center
            gap-10
          "
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/direct"
                ? pathname === "/direct"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.key}
                href={link.href}
                className={`
                  text-sm
                  whitespace-nowrap
                  pb-1
                  border-b-2
                  transition-colors
                  ${
                    isActive
                      ? "!text-orange-500 !border-orange-500 font-semibold"
                      : "!text-white/80 !border-transparent hover:!text-white"
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
      {/* =====================================================
          CENTER - BOOKING STEPPER
          Shows on /routelocation and /direct/book/*
      ====================================================== */}
      {isBookingFlow && (
        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            hidden
            md:flex
            items-center
          "
        >
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isActive = index === currentStepIndex;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.key} className="flex items-center">
                {/* Step */}
                <div className="flex flex-col items-center gap-1">
                  {/* Circle */}
                  <div
                    className={`
                      w-4
                      h-4
                      rounded-full
                      flex
                      items-center
                      justify-center
                      border-2
                      transition-colors
                      ${
                        isCompleted
                          ? "bg-emerald-500 border-emerald-500"
                          : isActive
                            ? "bg-orange-500 border-orange-500"
                            : "bg-transparent border-white/40"
                      }
                    `}
                  >
                    {isCompleted ? (
                      <Check
                        className="w-2.5 h-2.5 text-white"
                        strokeWidth={3}
                      />
                    ) : (
                      <span
                        className={`
                          w-2
                          h-2
                          rounded-full
                          ${isActive ? "bg-white" : "bg-transparent"}
                        `}
                      />
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`
                      text-[11px]
                      whitespace-nowrap
                      ${
                        isCompleted
                          ? "text-emerald-400"
                          : isActive
                            ? "text-orange-400 font-semibold"
                            : "text-white/40"
                      }
                    `}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector */}
                {!isLast && (
                  <div
                    className={`
                      h-[2px]
                      w-16
                      mx-3
                      mb-4
                      transition-colors
                      ${isCompleted ? "bg-emerald-500" : "bg-white/20"}
                    `}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
      {/* =====================================================
          RIGHT SIDE - NOTIFICATION + USER
      ====================================================== */}
      <div
        className="
          absolute
          right-6
          top-1/2
          -translate-y-1/2
          flex
          items-center
          gap-4
        "
      >
        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="
            relative
            w-9
            h-9
            flex
            items-center
            justify-center
            rounded-full
            hover:bg-white/10
            transition-colors
          "
        >
          <Bell className="text-white" size={18} />
        </button>

        {/* User */}
        <button
          type="button"
          className="
            flex
            items-center
            gap-2
            pl-1
            pr-2
            py-1
            rounded-full
            hover:bg-white/10
            transition-colors
          "
        >
          {/* Initials */}
          <span
            className="
              w-8
              h-8
              rounded-full
              bg-slate-500
              text-white
              text-xs
              font-semibold
              flex
              items-center
              justify-center
            "
          >
            {user.initials}
          </span>

          {/* Name */}
          <span className="text-white text-sm hidden sm:inline">
            {user.name}
          </span>

          {/* Dropdown */}
          <ChevronDown className="w-4 h-4 text-slate-300" />
        </button>
      </div>
    </header>
  );
}
