import SectionLabel from "./ui/SectionLabel";
import theme from "../styles/theme";

/**
 * @param {{
 *   aiResult: { confidence: number, medicines: Array<object>, notes: string },
 *   onUpdateMedicine: (index: number, field: string, value: string) => void,
 *   onUpdateNotes: (notes: string) => void,
 * }} props
 */
export default function ReviewTable({ aiResult, onUpdateMedicine, onUpdateNotes }) {
  return (
    <section>
      <SectionLabel>Review AI reading</SectionLabel>
      <div style={styles.confidenceRow}>
        <span style={styles.confidenceBadge}>{Math.round(aiResult.confidence * 100)}% confidence</span>
        <span style={styles.hint}>Check each line against the handwritten pad before approving.</span>
      </div>

      {/* Always horizontal (Medicine | Dosage | Frequency | Duration) — on
          narrow screens this scrolls sideways rather than stacking, see
          .rx-medsTableWrap / .rx-medsRow in styles/global.css */}
      <div style={styles.tableWrap} className="rx-medsTableWrap">
        <div style={{ ...styles.row, ...styles.headerRow }} className="rx-medsRow">
          <span style={styles.headerCell}>Medicine</span>
          <span style={styles.headerCell}>Dosage</span>
          <span style={styles.headerCell}>Frequency</span>
          <span style={styles.headerCell}>Duration</span>
        </div>
        {aiResult.medicines.map((m, i) => (
          <div key={i} style={styles.row} className="rx-medsRow">
            <input value={m.name} onChange={(e) => onUpdateMedicine(i, "name", e.target.value)} style={styles.cellInput} />
            <input value={m.dosage} onChange={(e) => onUpdateMedicine(i, "dosage", e.target.value)} style={styles.cellInput} />
            <input
              value={m.frequency}
              onChange={(e) => onUpdateMedicine(i, "frequency", e.target.value)}
              style={styles.cellInput}
            />
            <input
              value={m.duration}
              onChange={(e) => onUpdateMedicine(i, "duration", e.target.value)}
              style={styles.cellInput}
            />
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <SectionLabel>Notes</SectionLabel>
        <textarea value={aiResult.notes} onChange={(e) => onUpdateNotes(e.target.value)} style={styles.notes} />
      </div>
    </section>
  );
}

const styles = {
  confidenceRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" },
  confidenceBadge: {
    background: theme.colors.accentSoft,
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: 999,
  },
  hint: { fontSize: 13, color: theme.colors.textMuted },
  tableWrap: { border: `1px solid ${theme.colors.borderLight}`, borderRadius: 8, overflow: "hidden" },
  row: {
    display: "grid",
    gridTemplateColumns: "1.4fr 0.9fr 1fr 0.8fr",
    gap: 8,
    padding: "8px 10px",
    borderBottom: `1px solid ${theme.colors.borderLight}`,
    alignItems: "center",
  },
  headerRow: { background: "#F7FAF9" },
  headerCell: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    color: theme.colors.textMuted,
  },
  cellInput: {
    fontSize: 13,
    padding: "6px 8px",
    border: `1px solid ${theme.colors.borderLight}`,
    borderRadius: 6,
    color: theme.colors.textDark,
    background: "#FFFFFF",
    minWidth: 0,
  },
  notes: {
    width: "100%",
    boxSizing: "border-box",
    minHeight: 70,
    padding: "10px 12px",
    fontSize: 14,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 8,
    color: theme.colors.textDark,
    background: theme.colors.fieldBg,
    resize: "vertical",
    fontFamily: "inherit",
  },
};
