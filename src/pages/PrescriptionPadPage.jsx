import { useState } from "react";
import { Stethoscope, Send, Trash2, Loader2, RotateCcw, Check } from "lucide-react";

import PatientInfoCard from "../components/PatientInfoCard";
import DiagnosisField from "../components/DiagnosisField";
import CanvasToolbar from "../components/CanvasToolbar";
import PrescriptionCanvas from "../components/PrescriptionCanvas";
import ReviewTable from "../components/ReviewTable";
import ApprovedPanel from "../components/ApprovedPanel";
import Divider from "../components/ui/Divider";
import Button from "../components/ui/Button";

import useCanvasPad from "../hooks/useCanvasPad";
import usePrescriptionWorkflow from "../hooks/usePrescriptionWorkflow";
import { CANVAS_CONTENT_HEIGHT, MAX_HISTORY } from "../constants/config";
import theme from "../styles/theme";

import "../styles/global.css";

export default function PrescriptionPadPage() {
  // In a real app this comes from route params or a "select patient from
  // queue" screen upstream, not a hardcoded value.
  const [patient] = useState({
    name: "Raj Sharma",
    age: 45,
    gender: "Male",
    visitId: "OPD-1024",
    doctor: "Dr. Sharma",
  });

  const [diagnosis, setDiagnosis] = useState("");
  const [tool, setTool] = useState("pen");

  const canvas = useCanvasPad({ tool, contentHeight: CANVAS_CONTENT_HEIGHT, maxHistory: MAX_HISTORY });
  const workflow = usePrescriptionWorkflow();

  const { stage, aiResult, errorMsg } = workflow;
  const { hasInk, canUndo, canRedo } = canvas.state;

  const handleDone = () => {
    workflow.submit({ patient, diagnosis, imageDataUrl: canvas.getImageDataUrl() });
  };

  const handleStartNextPatient = () => {
    canvas.actions.resetAll();
    setDiagnosis("");
    setTool("pen");
    workflow.reset();
  };

  // The diagnosis + canvas block stays mounted at ALL stages (writing,
  // processing, review, approved) — it's only hidden with CSS. Unmounting
  // it via conditional JSX would destroy and recreate the <canvas> element
  // between patients, which is what caused writing to break after the
  // first patient. See useCanvasPad.js for the full explanation.
  const isWritingHidden = stage === "review" || stage === "approved";

  return (
    <div style={styles.page}>
      <div style={styles.card} className="rx-card">
        <header style={styles.header}>
          <Stethoscope size={20} color={theme.colors.headerText} strokeWidth={2} />
          <h1 style={styles.headerTitle}>AI Prescription System</h1>
        </header>

        <div style={styles.body}>
          <PatientInfoCard patient={patient} />
          <Divider />

          <div style={{ display: isWritingHidden ? "none" : "block" }}>
            <DiagnosisField value={diagnosis} onChange={setDiagnosis} disabled={stage === "processing"} />

            <section style={{ marginTop: 20 }}>
              <CanvasToolbar
                tool={tool}
                onToolChange={setTool}
                canUndo={canUndo}
                canRedo={canRedo}
                onUndo={canvas.actions.undo}
                onRedo={canvas.actions.redo}
              />
              <PrescriptionCanvas canvas={canvas} tool={tool} stage={stage} contentHeight={CANVAS_CONTENT_HEIGHT} />
            </section>

            {errorMsg && <div style={styles.errorBanner}>{errorMsg}</div>}

            <div style={styles.actionsRow}>
              <Button
                onClick={canvas.actions.clear}
                disabled={stage === "processing" || !hasInk}
                style={{ opacity: stage === "processing" || !hasInk ? 0.5 : 1 }}
              >
                <Trash2 size={16} /> Clear
              </Button>
              <Button
                variant="primary"
                onClick={handleDone}
                disabled={stage === "processing" || !hasInk}
                style={{
                  opacity: stage === "processing" || !hasInk ? 0.6 : 1,
                  cursor: stage === "processing" || !hasInk ? "not-allowed" : "pointer",
                }}
              >
                {stage === "processing" ? (
                  <>
                    <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Processing
                  </>
                ) : (
                  <>
                    <Send size={16} /> Done
                  </>
                )}
              </Button>
            </div>
          </div>

          {stage === "review" && aiResult && (
            <>
              <ReviewTable aiResult={aiResult} onUpdateMedicine={workflow.updateMedicine} onUpdateNotes={workflow.updateNotes} />
              <div style={styles.actionsRow}>
                <Button onClick={workflow.backToWriting}>
                  <RotateCcw size={16} /> Back to writing
                </Button>
                <Button variant="primary" onClick={workflow.approve}>
                  <Check size={16} /> Approve &amp; finalize
                </Button>
              </div>
            </>
          )}

          {stage === "approved" && <ApprovedPanel patient={patient} onStartNextPatient={handleStartNextPatient} />}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: theme.colors.pageBg,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "32px 16px",
    fontFamily: theme.font,
  },
  card: {
    width: "100%",
    maxWidth: 720,
    background: theme.colors.cardBg,
    borderRadius: 14,
    boxShadow: "0 10px 30px rgba(20,40,60,0.08), 0 2px 8px rgba(20,40,60,0.04)",
    overflow: "hidden",
  },
  header: { background: theme.colors.headerBg, padding: "18px 24px", display: "flex", alignItems: "center", gap: 10 },
  headerTitle: { color: theme.colors.headerText, fontSize: 18, fontWeight: 600, letterSpacing: 0.2, margin: 0 },
  body: { padding: "24px 28px 28px" },
  errorBanner: {
    marginTop: 14,
    padding: "10px 12px",
    borderRadius: 8,
    background: theme.colors.errorBg,
    color: theme.colors.errorText,
    fontSize: 13,
  },
  actionsRow: { marginTop: 18, display: "flex", justifyContent: "space-between", gap: 12 },
};
