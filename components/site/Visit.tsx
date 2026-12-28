"use client";

import { Analytics } from "@vercel/analytics/next";
import { useEffect } from "react";
import { visitSource } from "@/lib/source";

/** Counts the visit (Vercel, no cookies) and remembers where it came from. */
export default function Visit() {
  useEffect(() => {
    visitSource();
  }, []);
  return <Analytics />;
}
