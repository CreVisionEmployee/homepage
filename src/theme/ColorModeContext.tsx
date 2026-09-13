"use client";

import { createContext, useContext } from "react";

export type ColorMode = "light" | "dark";

export const ColorModeContext = createContext<{
  mode: ColorMode;
  toggleColorMode: () => void;
}>({
  mode: "dark",
  toggleColorMode: () => undefined,
});

export function useColorMode() {
  return useContext(ColorModeContext);
}
