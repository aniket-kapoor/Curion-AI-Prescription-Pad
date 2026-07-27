import theme from "./theme";

const { colors } = theme;

export const sectionLabel = {
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: 1,
  textTransform: "uppercase",
  color: colors.labelMuted,
  marginBottom: 10,
};

export const divider = {
  height: 1,
  background: colors.borderLight,
  margin: "22px 0",
};

export const btnGhost = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "10px 16px",
  borderRadius: 8,
  border: `1px solid ${colors.border}`,
  background: colors.cardBg,
  color: "#3E5C58",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
};

export const btnPrimary = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
  background: colors.accent,
  color: "#FFFFFF",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
};
