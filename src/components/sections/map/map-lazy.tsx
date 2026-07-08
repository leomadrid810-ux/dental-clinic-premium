"use client";

import dynamic from "next/dynamic";

/**
 * `ssr: false` dynamic imports must originate from a Client Component in
 * the App Router — this thin wrapper is that boundary, kept separate from
 * `map-section.tsx` so the section heading/address stay server-rendered.
 */
const MapEmbed = dynamic(() => import("./map-embed"), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] w-full animate-pulse rounded-lg border border-border bg-muted" />
  ),
});

export default MapEmbed;
