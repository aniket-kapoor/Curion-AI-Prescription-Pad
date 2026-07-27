// ---- Replace with your real endpoint ----
export const BACKEND_URL = "http://127.0.0.1:8000";

// How tall the actual writing surface is, in CSS pixels. This is bigger than
// what's visible at once — the doctor scrolls the frame (via trackpad, the
// scrollbar, or the on-screen chevrons) to reach more space, while the card
// around it stays the same size.
export const CANVAS_CONTENT_HEIGHT = 1100;

// Undo/redo history is capped so it doesn't grow forever during a long note.
export const MAX_HISTORY = 60;
