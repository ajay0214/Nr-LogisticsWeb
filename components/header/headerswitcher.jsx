"use client";

import { usePathname } from "next/navigation";
import Header from "./header";
import Titleheader from "../titleheader/titleheader";

export default function HeaderSwitcher() {
  const pathname = usePathname();

  const isDirectPage =
    pathname === "/direct" ||
    pathname.startsWith("/direct/") ||
    pathname === "/routelocation";

  return isDirectPage ? <Titleheader /> : <Header />;
}
