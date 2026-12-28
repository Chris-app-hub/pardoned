"use client";

import { useEffect } from "react";
import { startMotion } from "@/lib/motion";

/** Starts the scroll effects. They live in lib/motion.ts. */
export default function Motion() {
  useEffect(() => startMotion(), []);
  return null;
}
