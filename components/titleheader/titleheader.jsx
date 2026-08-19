"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown } from "lucide-react";

export default function Titleheader({
  user = { name: "Samuel", initials: "SR" },
}) {
  const pathname = usePathname();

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

  return (
    <header className="w-full bg-[#0B2545] px-6 py-3 flex items-center justify-between">
      {/* Logo + Navigation */}
      <div className="flex items-center gap-8 shrink-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 select-none">
          <span className="text-white font-bold text-lg tracking-wide">
            NR LOGISTICS
          </span>

          <span className="text-orange-500 font-bold text-lg leading-none">
            &raquo;
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/direct"
                ? pathname === "/direct"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.key}
                href={link.href}
                className={`text-sm pb-1 border-b-2 transition-colors ${
                  isActive
                    ? "!text-orange-500 !border-orange-500 font-medium"
                    : "!text-white/80 !border-transparent hover:!text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4 shrink-0">
        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <Bell className="text-white" size={18} />
        </button>

        {/* User */}
        <button
          type="button"
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-white/10 transition-colors"
        >
          <span className="w-8 h-8 rounded-full bg-slate-500 text-white text-xs font-semibold flex items-center justify-center">
            {user.initials}
          </span>

          <span className="text-white text-sm hidden sm:inline">
            {user.name}
          </span>

          <ChevronDown className="w-4 h-4 text-slate-300" />
        </button>
      </div>
    </header>
  );
}
