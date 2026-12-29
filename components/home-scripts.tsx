"use client";

import { useEffect } from "react";
import { startHome, startSlideIn } from "@/lib/original-scripts";
import { whileMounted } from "@/lib/while-mounted";

export function SlideInScripts() {
  useEffect(() => whileMounted(startSlideIn), []);
  return null;
}

/** Sets the home page moving, with the scripts of usf_homepage.html. */
export function HomeScripts() {
  useEffect(() => whileMounted(startHome), []);
  return null;
}
