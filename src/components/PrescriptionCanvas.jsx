import { Loader2, ChevronUp, ChevronDown } from "lucide-react";
import theme from "../styles/theme";

/**
 * The actual writing surface: a tall scrollable canvas styled like a
 * prescription pad (℞ watermark + ruled lines), driven entirely by the
 * `canvas` object returned from useCanvasPad().
 *
 * @param {{
 *   canvas: ReturnType<typeof import("../hooks/useCanvasPad").default>,
 *   tool: "pen"|"eraser",
 *   stage: "writing"|"processing"|"review"|"approved",
 *   contentHeight: number,
 * }} props
 */
export default function PrescriptionCanvas({ canvas, tool, stage, contentHeight }) {
  const { refs, state, handlers, actions } = canvas;
  const { canvasRef, canvasFrameRef, scrollWrapperRef } = refs;
  const { hasInk } = state;

  return (
    <>
      <div style={styles.scrollWrapper} className="rx-scrollWrapper" ref={scrollWrapperRef}>
        <div ref={canvasFrameRef} style={{ ...styles.frame, height: contentHeight }}>
          <div style={styles.watermark}>℞</div>
          <div style={styles.ruleLines} />
          <canvas
            ref={canvasRef}
            style={{
              ...styles.canvas,
              cursor: tool === "eraser" ? "cell" : "crosshair",
              pointerEvents: stage === "processing" ? "none" : "auto",
              opacity: stage === "processing" ? 0.5 : 1,
            }}
            onMouseDown={handlers.startDraw}
            onMouseMove={handlers.draw}
            onMouseUp={handlers.stopDraw}
            onMouseLeave={handlers.stopDraw}
            onTouchStart={handlers.startDraw}
            onTouchMove={handlers.draw}
            onTouchEnd={handlers.stopDraw}
          />
          {!hasInk && stage === "writing" && (
            <div style={styles.placeholder}>
              Doctor writes here using mouse / stylus — scroll down for more space
            </div>
          )}
          {stage === "processing" && (
            <div style={styles.processingOverlay}>
              <Loader2 size={26} style={{ animation: "spin 1s linear infinite" }} />
              <span style={{ marginTop: 8, fontSize: 14, color: "#3E5C58" }}>
                Reading the prescription…
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Reliable scroll buttons — a stylus mid-stroke can't cleanly trigger
          a scroll gesture, so this is the dependable fallback on tablets. */}
      <div style={styles.nudgeRow}>
        <button style={styles.nudgeBtn} onClick={() => actions.nudgeScroll(-220)} aria-label="Scroll up">
          <ChevronUp size={14} /> Scroll up
        </button>
        <button style={styles.nudgeBtn} onClick={() => actions.nudgeScroll(220)} aria-label="Scroll down for more space">
          Scroll for more space <ChevronDown size={14} />
        </button>
      </div>
    </>
  );
}

const styles = {
  scrollWrapper: {
    height: 340,
    overflowY: "auto",
    borderRadius: 10,
    border: `1px solid ${theme.colors.border}`,
    background: theme.colors.paper,
  },
  frame: { position: "relative", width: "100%", background: theme.colors.paper },
  watermark: {
    position: "absolute",
    top: 10,
    left: 14,
    fontSize: 40,
    fontWeight: 700,
    color: "rgba(29,53,87,0.07)",
    pointerEvents: "none",
    userSelect: "none",
  },
  ruleLines: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "repeating-linear-gradient(to bottom, transparent 0 39px, rgba(29,53,87,0.08) 39px 40px)",
    pointerEvents: "none",
  },
  canvas: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    touchAction: "none",
  },
  placeholder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    textAlign: "center",
    marginTop: 90,
    color: "#B7C4C2",
    fontSize: 14,
    pointerEvents: "none",
    padding: "0 20px",
  },
  processingOverlay: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.55)",
  },
  nudgeRow: { display: "flex", justifyContent: "space-between", marginTop: 8 },
  nudgeBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 600,
    color: theme.colors.labelMuted,
    background: theme.colors.toolbarBg,
    border: "1px solid #E1E8E7",
    borderRadius: 7,
    cursor: "pointer",
  },
};
