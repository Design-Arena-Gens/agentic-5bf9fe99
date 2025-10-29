"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./icons";
import { useTheme } from "./theme-provider";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-base-200 bg-white/80 shadow-sm transition hover:border-emerald dark:bg-base-900"
    >
      {isDark ? (
        <SunIcon className="h-5 w-5 text-emerald" />
      ) : (
        <MoonIcon className="h-5 w-5 text-emerald" />
      )}
    </button>
  );
}
