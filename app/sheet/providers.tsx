"use client";

import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { blueprintTheme } from "../theme/blueprint.js";

export function Providers({ children }: { children: ReactNode }) {
  return <Theme theme={blueprintTheme} mode="dark">{children}</Theme>;
}
