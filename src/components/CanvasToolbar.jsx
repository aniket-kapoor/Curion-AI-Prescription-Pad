import { Pencil, Eraser, Undo2, Redo2 } from "lucide-react";
import ToolButton from "./ui/ToolButton";
import SectionLabel from "./ui/SectionLabel";
import theme from "../styles/theme";

/**
 * @param {{
 *   tool: "pen"|"eraser",
 *   onToolChange: (tool: "pen"|"eraser") => void,
 *   canUndo: boolean,
 *   canRedo: boolean,
 *   onUndo: () => void,
 *   onRedo: () => void,
 * }} props
 */
export default function CanvasToolbar({ tool, onToolChange, canUndo, canRedo, onUndo, onRedo }) {
  return (
    <div style={styles.row}>
      <SectionLabel>Prescription</SectionLabel>
      <div style={styles.toolbar}>
        <ToolButton
          active={tool === "pen"}
          onClick={() => onToolChange("pen")}
          label="Pen"
          icon={<Pencil size={16} />}
        />
        <ToolButton
          active={tool === "eraser"}
          onClick={() => onToolChange("eraser")}
          label="Eraser"
          icon={<Eraser size={16} />}
        />
        <div style={styles.divider} />
        <ToolButton onClick={onUndo} disabled={!canUndo} label="Undo" icon={<Undo2 size={16} />} />
        <ToolButton onClick={onRedo} disabled={!canRedo} label="Redo" icon={<Redo2 size={16} />} />
      </div>
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    background: theme.colors.toolbarBg,
    padding: 4,
    borderRadius: 10,
    marginBottom: 8,
  },
  divider: { width: 1, height: 20, background: theme.colors.border, margin: "0 4px" },
};
