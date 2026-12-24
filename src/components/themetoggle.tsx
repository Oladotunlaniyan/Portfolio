"use client";

import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  className?: string;
  inverted?: boolean;
}

const ThemeToggle = ({ className, inverted = false }: ThemeToggleProps) => {
  const { theme, setTheme, systemTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;

  const defaultClasses = inverted
    ? "cursor-pointer min-w-10 min-h-10 p-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-[#f5f0eb] backdrop-blur-sm transition-colors duration-200 flex items-center justify-center"
    : `cursor-pointer min-w-10 min-h-10 p-2 rounded-lg border border-neutral-200 dark:border-white/10 ${
        currentTheme === "dark"
          ? "bg-white/5 hover:bg-white/15 text-neutral-200"
          : "bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
      } backdrop-blur-sm transition-colors duration-200 flex items-center justify-center`;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      onClick={() =>
        setTheme(currentTheme === "dark" ? "light" : "dark")
      }
      className={className ?? defaultClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait">
        {currentTheme === "dark" ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="w-4 h-4 text-amber-300" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className={`w-4 h-4 ${inverted ? "text-[#f5f0eb]" : "text-neutral-700"}`} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default ThemeToggle;
