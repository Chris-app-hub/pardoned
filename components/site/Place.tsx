"use client";

import { useLayoutEffect } from "react";
import { startPlace } from "@/lib/place";

/** Runs before the scroll effects start, so they begin from the right spot. */
export default function Place() {
  useLayoutEffect(() => startPlace(), []);
  return null;
}
