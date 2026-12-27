import { motion } from "framer-motion";
import { Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

interface ThemeToggleProps {
  className?: string;
}

const leafMaskStyle = {
  WebkitMaskImage: "url(/NATLEAF-LOGO-FOLHA.png)",
  maskImage: "url(/NATLEAF-LOGO-FOLHA.png)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { toggleTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-16 h-8 rounded-full overflow-hidden cursor-pointer focus:outline-none ${className}`}
      style={{
        background: isDark ? "#1b1b1d" : "#f8f3ea",
        border: isDark ? "2px solid #2f2f33" : "2px solid #1c1c1c",
        boxShadow: isDark
          ? "inset 0 2px 6px rgba(0,0,0,0.8)"
          : "inset 0 1px 2px rgba(0,0,0,0.08)",
      }}
      whileTap={{ scale: 0.96 }}
      aria-label={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
      role="switch"
      aria-checked={isDark}
    >
      {/* Ícones do trilho */}
      <div className="absolute inset-0 flex items-center justify-between px-2">
        <span
          className="block w-4 h-4 transition-opacity duration-300"
          style={{
            ...leafMaskStyle,
            backgroundColor: "#4a4a4f",
            opacity: isDark ? 1 : 0,
          }}
        />
        <Moon
          className="w-4 h-4 transition-opacity duration-300"
          style={{ color: "#cfc9c0", opacity: isDark ? 0 : 1 }}
          fill="currentColor"
          strokeWidth={1}
        />
      </div>

      {/* Thumb */}
      <motion.div
        className="absolute top-0.5 w-7 h-7 rounded-full flex items-center justify-center"
        style={{
          background: isDark ? "#111113" : "#f6b51b",
          boxShadow: isDark
            ? "0 0 0 2px #f59e0b, 0 0 14px 3px rgba(245,158,11,0.7)"
            : "0 2px 6px rgba(0,0,0,0.25)",
        }}
        animate={{ x: isDark ? 30 : 2 }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <Moon
            className="w-4 h-4"
            style={{
              color: "#fbbf24",
              filter: "drop-shadow(0 0 4px rgba(251,191,36,0.9))",
            }}
            fill="currentColor"
            strokeWidth={1}
          />
        ) : (
          <span
            aria-hidden
            className="block w-4 h-4"
            style={{
              ...leafMaskStyle,
              backgroundColor: "#166534",
            }}
          />
        )}
      </motion.div>
    </motion.button>
  );
}
