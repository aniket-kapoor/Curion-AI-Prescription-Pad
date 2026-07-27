import theme from "../../styles/theme";

export default function ToolButton({ active, disabled, onClick, label, icon }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={!!active}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        borderRadius: 7,
        border: "none",
        background: active ? theme.colors.accent : "transparent",
        color: active ? "#FFFFFF" : "#3E5C58",
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {icon}
    </button>
  );
}
