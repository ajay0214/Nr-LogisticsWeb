export const COLOR_CLASSES = {
  green: {
    bg: "bg-green-50",
    text: "text-green-700",
    ring: "ring-green-200",
    dot: "bg-green-500",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "ring-blue-200",
    dot: "bg-blue-500",
  },
  yellow: {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    ring: "ring-yellow-200",
    dot: "bg-yellow-500",
  },
  red: {
    bg: "bg-red-50",
    text: "text-red-700",
    ring: "ring-red-200",
    dot: "bg-red-500",
  },
  gray: {
    bg: "bg-gray-50",
    text: "text-gray-700",
    ring: "ring-gray-200",
    dot: "bg-gray-400",
  },
};

export const CARRIER_BADGE = {
  indiapost: {
    label: "India Post",
    bgClass: "bg-red-50",
    textClass: "text-red-700",
    ringClass: "ring-red-200",
    dotClass: "bg-red-500",
  },
  delhivery: {
    label: "Delhivery",
    bgClass: "bg-blue-50",
    textClass: "text-blue-700",
    ringClass: "ring-blue-200",
    dotClass: "bg-blue-500",
  },
  "delhivery-b2b": {
    label: "Delhivery B2B",
    bgClass: "bg-blue-50",
    textClass: "text-blue-700",
    ringClass: "ring-blue-200",
    dotClass: "bg-blue-500",
  },
  default: {
    label: "Auto",
    bgClass: "bg-gray-50",
    textClass: "text-gray-700",
    ringClass: "ring-gray-200",
    dotClass: "bg-gray-400",
  },
};

export function resolveStatus(status = "") {
  const value = String(status).toLowerCase();

  if (value.includes("deliver")) {
    return { label: "Delivered", color: "green" };
  }

  if (
    value.includes("transit") ||
    value.includes("dispatch") ||
    value.includes("bagged") ||
    value.includes("manifest")
  ) {
    return { label: "In Transit", color: "blue" };
  }

  if (
    value.includes("pending") ||
    value.includes("book") ||
    value.includes("received")
  ) {
    return { label: "Booked", color: "yellow" };
  }

  if (
    value.includes("fail") ||
    value.includes("return") ||
    value.includes("exception")
  ) {
    return { label: "Attention Needed", color: "red" };
  }

  return { label: status || "Status Update", color: "gray" };
}
