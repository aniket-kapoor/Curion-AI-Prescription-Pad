import { Check } from "lucide-react";
import Button from "./ui/Button";
import theme from "../styles/theme";

/**
 * @param {{ patient: { name: string, visitId: string }, onStartNextPatient: () => void }} props
 */
export default function ApprovedPanel({ patient, onStartNextPatient }) {
  return (
    <div style={styles.box}>
      <Check size={28} color={theme.colors.accent} />
      <h2 style={styles.title}>Prescription approved</h2>
      <p style={styles.sub}>
        This has been finalized for {patient.name} ({patient.visitId}).
      </p>
      <Button onClick={onStartNextPatient}>Start next patient</Button>
    </div>
  );
}

const styles = {
  box: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "30px 10px" },
  title: { fontSize: 18, color: theme.colors.textDark, margin: "10px 0 4px" },
  sub: { fontSize: 14, color: theme.colors.textMuted, margin: "0 0 18px" },
};
