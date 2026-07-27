import SectionLabel from "./ui/SectionLabel";
import theme from "../styles/theme";

function PatientField({ label, value }) {
  return (
    <div style={styles.field}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  );
}

/**
 * @param {{ patient: { name: string, age: number, gender: string, visitId: string, doctor: string } }} props
 */
export default function PatientInfoCard({ patient }) {
  return (
    <section>
      <SectionLabel>Patient information</SectionLabel>
      <div style={styles.grid} className="rx-patientGrid">
        <PatientField label="Patient" value={patient.name} />
        <PatientField label="Age" value={patient.age} />
        <PatientField label="Gender" value={patient.gender} />
        <PatientField label="Visit ID" value={patient.visitId} />
        <PatientField label="Doctor" value={patient.doctor} />
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    rowGap: 10,
    columnGap: 16,
  },
  field: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: `1px solid ${theme.colors.borderLight}`,
    paddingBottom: 6,
  },
  label: { fontSize: 13, color: theme.colors.textMuted },
  value: { fontSize: 14, fontWeight: 600, color: theme.colors.textDark },
};
