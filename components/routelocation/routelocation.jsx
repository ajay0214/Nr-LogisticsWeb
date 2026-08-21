"use client";

import { useState } from "react";
import {
  MapPin,
  ChevronDown,
  ArrowRight,
  Lock,
  RadioTower,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function RoutePage() {
  const [pickup, setPickup] = useState({
    address: "",
    landmark: "",
    contactName: "",
    countryCode: "+91",
    mobile: "",
  });

  const [delivery, setDelivery] = useState({
    address: "",
    landmark: "",
    contactName: "",
    countryCode: "+91",
    mobile: "",
  });

  const handlePickupChange = (field, value) => {
    setPickup((prev) => ({ ...prev, [field]: value }));
  };

  const handleDeliveryChange = (field, value) => {
    setDelivery((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top accent border like screenshot */}
      <div className="h-1 w-full bg-[#0B2545]" />

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Page Heading - Full Width Center */}
        <div className="w-full text-center mb-10 ">
          <h1
            className="font-extrabold text-[#0B2545] leading-tight ml-[230]"
            style={{ fontSize: "42px", marginBottom: "8px" }}
          >
            Tell us where to collect and deliver
          </h1>

          <p
            className="text-sm md:text-base text-slate-500 mt-0"
            style={{ marginBottom: "-8px" }}
          >
            Provide accurate addresses for smooth pickup and on-time delivery.
          </p>
        </div>

        {/* Pickup + Delivery - Same Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pickup Location */}
          <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center mt-[-10]">
                <MapPin
                  className="w-5 h-5 text-orange-500"
                  fill="currentColor"
                />
              </div>

              <h2
                className="font-semibold text-[#0B2545]"
                style={{ fontSize: "28px" }}
              >
                Pickup location
              </h2>
            </div>

            {/* Full Address */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Full address
              </label>

              <input
                type="text"
                placeholder="House / Building, Street, Area, City, Pincode"
                value={pickup.address}
                onChange={(e) => handlePickupChange("address", e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
              />
            </div>

            {/* Landmark + Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Landmark (optional)
                </label>

                <input
                  type="text"
                  placeholder="e.g., Near MG Road Metro"
                  value={pickup.landmark}
                  onChange={(e) =>
                    handlePickupChange("landmark", e.target.value)
                  }
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Contact name
                </label>

                <input
                  type="text"
                  placeholder="Enter full name"
                  value={pickup.contactName}
                  onChange={(e) =>
                    handlePickupChange("contactName", e.target.value)
                  }
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Mobile number
              </label>

              <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                <div className="flex items-center gap-1 px-3 py-3 border-r border-slate-200 bg-slate-50">
                  <span className="text-sm text-slate-600">
                    {pickup.countryCode}
                  </span>

                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>

                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={pickup.mobile}
                  onChange={(e) => handlePickupChange("mobile", e.target.value)}
                  className="flex-1 px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Delivery Location */}
          <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center mt-[-10]">
                <MapPin
                  className="w-5 h-5 text-[#27ae60]"
                  fill="currentColor"
                />
              </div>

              <h2
                className="font-semibold text-[#0B2545]"
                style={{ fontSize: "28px" }}
              >
                Delivery location
              </h2>
            </div>

            {/* Full Address */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Full address
              </label>

              <input
                type="text"
                placeholder="House / Building, Street, Area, City, Pincode"
                value={delivery.address}
                onChange={(e) =>
                  handleDeliveryChange("address", e.target.value)
                }
                className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
              />
            </div>

            {/* Landmark + Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Landmark (optional)
                </label>

                <input
                  type="text"
                  placeholder="e.g., Near City Center Mall"
                  value={delivery.landmark}
                  onChange={(e) =>
                    handleDeliveryChange("landmark", e.target.value)
                  }
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Contact name
                </label>

                <input
                  type="text"
                  placeholder="Enter full name"
                  value={delivery.contactName}
                  onChange={(e) =>
                    handleDeliveryChange("contactName", e.target.value)
                  }
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Mobile number
              </label>

              <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                <div className="flex items-center gap-1 px-3 py-3 border-r border-slate-200 bg-slate-50">
                  <span className="text-sm text-slate-600">
                    {delivery.countryCode}
                  </span>

                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>

                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={delivery.mobile}
                  onChange={(e) =>
                    handleDeliveryChange("mobile", e.target.value)
                  }
                  className="flex-1 px-3.5 py-3 text-sm placeholder:text-slate-400 text-slate-700 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
          <button
            type="button"
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Save for later
          </button>

          <Link
            href="/direct/book/package"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 text-sm font-semibold !text-white hover:bg-orange-600 transition-colors"
          >
            Continue to package
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
