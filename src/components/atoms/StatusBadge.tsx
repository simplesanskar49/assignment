import { tokens } from "../../styles/tokens";

interface StatusBadgeProps {
  status: "Active" | "Inactive";
}

const active = { bg: tokens.color.successBg, color: tokens.color.activeText, border: tokens.color.activeBorder };
const inactive = { bg: tokens.color.errorBg, color: tokens.color.inactiveRed, border: tokens.color.errorBorder };

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const s = status === "Active" ? active : inactive;
  return (
    <span
      aria-label={`Status: ${status}`}
      style={{
        display: "inline-block",
        padding: "3px 0.75rem",
        borderRadius: "62.4375rem",
        fontSize: "0.75rem",
        fontWeight: 500,
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
