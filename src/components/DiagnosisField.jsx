import SectionLabel from "./ui/SectionLabel";
import theme from "../styles/theme";

/**
 * @param {{ value: string, onChange: (value: string) => void, disabled?: boolean }} props
 */
export default function DiagnosisField({ value, onChange, disabled }) {
  return (
    <section>
      <SectionLabel>Diagnosis</SectionLabel>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. Acute pharyngitis with mild fever"
        disabled={disabled}
        style={styles.input}
      />
    </section>
  );
}

const styles = {
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    fontSize: 14,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 8,
    color: theme.colors.textDark,
    background: theme.colors.fieldBg,
  },
};
