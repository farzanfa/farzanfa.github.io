"use client";

import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { graphiteTheme } from "../theme/graphite.js";

export function Providers({ children }: { children: ReactNode }) {
  return <Theme theme={graphiteTheme} mode="dark">{children}</Theme>;
}
