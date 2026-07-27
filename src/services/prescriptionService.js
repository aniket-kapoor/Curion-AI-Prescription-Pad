import { BACKEND_URL } from "../constants/config";

/**
 * Sends the patient info, diagnosis, and captured canvas image to the
 * backend for OCR/AI parsing, and returns the structured result.
 *
 * Swap the MOCK block below for the real fetch call once your FastAPI
 * endpoint is ready — the request/response shape already matches what
 * <ReviewTable /> expects, so no other file needs to change.
 *
 * @param {{ patient: object, diagnosis: string, prescription_image: string }} payload
 * @returns {Promise<{ confidence: number, medicines: Array<object>, notes: string }>}
 */
export async function analyzePrescription(payload) {
  // =====================================================================
  // REAL BACKEND CALL — uncomment once your API is ready:
  // =====================================================================
  // const res = await fetch(BACKEND_URL, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // });
  // if (!res.ok) throw new Error(`Server responded ${res.status}`);
  // return res.json();

  // =====================================================================
  // MOCK RESPONSE — remove once the real call above is wired in.
  // Simulates OCR/AI parsing latency and a typical structured reply.
  // =====================================================================
  await new Promise((resolve) => setTimeout(resolve, 1600));
  return {
    confidence: 0.91,
    medicines: [
      { name: "Paracetamol 500mg", dosage: "1 tablet", frequency: "Twice daily", duration: "5 days" },
      { name: "Azithromycin 250mg", dosage: "1 tablet", frequency: "Once daily", duration: "3 days" },
      { name: "Cetirizine 10mg", dosage: "1 tablet", frequency: "At night", duration: "5 days" },
    ],
    notes: "Advise plenty of fluids and rest. Follow up if fever persists beyond 3 days.",
  };
}




// import { BACKEND_URL } from "../constants/config";

// /**
//  * Sends patient info, diagnosis, and canvas image to the backend.
//  *
//  * @param {{ patient: object, diagnosis: string, imageDataUrl?: string, prescription_image?: string }} payload
//  */
// export async function analyzePrescription(payload) {
//   // 1. Resolve visit_id handling both camelCase (visitId) and snake_case (visit_id)
//   const visitId =
//     payload.visit_id ||
//     payload.visitId ||
//     payload.patient?.visitId ||
//     payload.patient?.visit_id ||
//     payload.patient?.id ||
//     "OPD-1024"; // Fallback for safety

//   // 2. Extract image data handling both `imageDataUrl` and `prescription_image`
//   const imageBase64 = payload.imageDataUrl || payload.prescription_image || payload.image;

//   if (!imageBase64) {
//     throw new Error("No prescription image was captured from the canvas.");
//   }

//   // 3. Post to FastAPI backend
//   const res = await fetch(`${BACKEND_URL}/analyzePrescription/precription/analyze`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       visit_id: visitId,
//       diagnosis: payload.diagnosis || "",
//       prescription_image: imageBase64,
//     }),
//   });

//   if (!res.ok) {
//     const errorBody = await res.json().catch(() => ({}));
//     throw new Error(errorBody.detail || `Server responded with status ${res.status}`);
//   }

//   return await res.json();
// }