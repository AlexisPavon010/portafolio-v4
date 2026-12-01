"use client";

import dynamic from "next/dynamic";
import { CorePlaceholder } from "@/components/core-placeholder";

const NetworkCore = dynamic(() => import("@/components/network-core"), {
  ssr: false,
  loading: () => <CorePlaceholder />,
});

export function NetworkStage() {
  return (
    <>
      <CorePlaceholder />
      <NetworkCore />
    </>
  );
}
