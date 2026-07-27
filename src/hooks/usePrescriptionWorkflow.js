import { useState, useCallback } from "react";
import { analyzePrescription } from "../services/prescriptionService";

/**

 */
export default function usePrescriptionWorkflow() {
  const [stage, setStage] = useState("writing"); // writing | processing | review | approved
  const [aiResult, setAiResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const submit = useCallback(async ({ patient, diagnosis, imageDataUrl }) => {
    setErrorMsg("");
    setStage("processing");
    try {
      const data = await analyzePrescription({
        patient,
        diagnosis,
        prescription_image: imageDataUrl,
      });
      setAiResult(data);
      setStage("review");
    } catch (err) {
      console.error(err);
      setErrorMsg("Couldn't reach the server. Check your connection and try again.");
      setStage("writing");
    }
  }, []);

  const approve = useCallback(() => setStage("approved"), []);

  const backToWriting = useCallback(() => {
    setStage("writing");
    setAiResult(null);
  }, []);

  const updateMedicine = useCallback((index, field, value) => {
    setAiResult((prev) => {
      const medicines = [...prev.medicines];
      medicines[index] = { ...medicines[index], [field]: value };
      return { ...prev, medicines };
    });
  }, []);

  const updateNotes = useCallback((notes) => {
    setAiResult((prev) => ({ ...prev, notes }));
  }, []);

  
  const reset = useCallback(() => {
    setStage("writing");
    setAiResult(null);
    setErrorMsg("");
  }, []);

  return {
    stage,
    aiResult,
    errorMsg,
    submit,
    approve,
    backToWriting,
    updateMedicine,
    updateNotes,
    reset,
  };
}
