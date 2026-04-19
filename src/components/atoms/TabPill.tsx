import { useState } from "react";
import { tokens } from "../../styles/tokens";

interface TabPillProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

const TabPill = ({ label, count, active, onClick }: TabPillProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      role="tab"
      aria-selected={active}
      aria-label={`${label} tab, ${count} items`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 1rem",
        borderRadius: tokens.borderRadius.sm,
        border: "none",
        background: active
          ? tokens.color.accent
          : hovered
            ? tokens.color.hoverGray
            : "transparent",
        color: active ? tokens.color.white : tokens.color.textPrimary,
        fontWeight: 500,
        fontSize: "0.875rem",
        cursor: "pointer",
        transition: "all 0.15s",
        whiteSpace: "nowrap",
      }}
    >
      {label}
      <span
        style={{
          background: active ? "rgba(255,255,255,0.25)" : tokens.color.border,
          color: active ? tokens.color.white : tokens.color.textSecondary,
          borderRadius: tokens.borderRadius.sm,
          fontSize: "0.75rem",
          fontWeight: 600,
          padding: "2px 0.5rem",
        }}
      >
        {count}
      </span>
    </button>
  );
};

export default TabPill;
