# AI Prescription System — Frontend

A React frontend for a doctor's prescription pad: patient info, a
scrollable stylus-friendly writing canvas with pen/eraser + undo/redo,
submission to an AI/OCR backend, and an editable review screen before
final approval.

## Project structure

```
src/
├── App.jsx                      # App root, renders the one page
├── main.jsx                     # Vite entry point
├── constants/
│   └── config.js                # BACKEND_URL, canvas size, history limit
├── services/
│   └── prescriptionService.js   # API call to the backend (mocked for now)
├── styles/
│   ├── theme.js                 # color tokens, font
│   ├── sharedStyles.js          # style objects reused by 2+ components
│   └── global.css               # keyframes, scrollbar, responsive/tablet rules
├── hooks/
│   ├── useCanvasHistory.js       # undo/redo stack (snapshot-based)
│   ├── useCanvasPad.js           # canvas sizing + pen/eraser drawing + history
│   └── usePrescriptionWorkflow.js # writing -> processing -> review -> approved
├── components/
│   ├── ui/                       # small, dumb building blocks
│   │   ├── SectionLabel.jsx
│   │   ├── Divider.jsx
│   │   ├── Button.jsx
│   │   └── ToolButton.jsx
│   ├── PatientInfoCard.jsx
│   ├── DiagnosisField.jsx
│   ├── CanvasToolbar.jsx          # pen / eraser / undo / redo
│   ├── PrescriptionCanvas.jsx     # the scrollable "paper" writing surface
│   ├── ReviewTable.jsx            # editable AI-parsed medicines table
│   └── ApprovedPanel.jsx          # "start next patient" confirmation screen
└── pages/
    └── PrescriptionPadPage.jsx    # composes everything above into one screen
```

## How the pieces fit together

- **`useCanvasPad`** owns everything about the writing surface itself:
  sizing the canvas correctly on high-DPI/tablet screens, pen vs eraser
  strokes, and clearing. It uses **`useCanvasHistory`** internally for
  undo/redo, so history logic is testable/reusable on its own.
- **`usePrescriptionWorkflow`** owns the `writing → processing → review →
  approved` state machine and calls into `services/prescriptionService.js`
  to talk to your backend.
- **`PrescriptionPadPage`** is the only place that wires the two hooks
  together and passes data down to the presentational components.



The request payload is already shaped as:

```json
{
  "patient": { "name": "...", "age": 45, "gender": "...", "visitId": "...", "doctor": "..." },
  "diagnosis": "...",
  "prescription_image": "data:image/png;base64,...."
}
```

The expected response shape (used by `ReviewTable.jsx`) is:

```json
{
  "confidence": 0.91,
  "medicines": [
    { "name": "...", "dosage": "...", "frequency": "...", "duration": "..." }
  ],
  "notes": "..."
}
```

If your backend returns something different, adjust `ReviewTable.jsx`
to match — that's the only component that reads this shape.

## Running it

```bash
npm install
npm run dev
```

Requires `react`, `react-dom`, and `lucide-react` (already in
`package.json`).
