import { useRef, useState, useCallback } from "react";

/**

 *
 * @param {object} params
 * @param {React.RefObject<HTMLCanvasElement>} params.canvasRef
 * @param {React.RefObject<HTMLDivElement>} params.canvasFrameRef - element whose size the canvas matches
 * @param {(ctx: CanvasRenderingContext2D) => void} params.configureContext - re-applies pen/eraser style after a restore
 * @param {number} [params.maxHistory=60]
 */
export default function useCanvasHistory({ canvasRef, canvasFrameRef, configureContext, maxHistory = 60 }) {
  const historyRef = useRef([]);
  const indexRef = useRef(-1);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const pushHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const snapshot = canvas.toDataURL();

    const trimmed = historyRef.current.slice(0, indexRef.current + 1);
    trimmed.push(snapshot);
    if (trimmed.length > maxHistory) trimmed.shift();

    historyRef.current = trimmed;
    indexRef.current = trimmed.length - 1;
    setCanUndo(indexRef.current > 0);
    setCanRedo(false);
  }, [canvasRef, maxHistory]);

  const restoreFromHistory = useCallback(
    (index, onDone) => {
      const canvas = canvasRef.current;
      const frame = canvasFrameRef.current;
      const snapshot = historyRef.current[index];
      if (!canvas || !frame || !snapshot) return;

      const rect = frame.getBoundingClientRect();
      const ctx = canvas.getContext("2d");
      const ratio = window.devicePixelRatio || 1;
      const img = new Image();
      img.onload = () => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.scale(ratio, ratio);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
        configureContext(ctx);
        onDone?.(index > 0);
      };
      img.src = snapshot;
    },
    [canvasRef, canvasFrameRef, configureContext]
  );

  const undo = useCallback(
    (onRestored) => {
      if (indexRef.current <= 0) return;
      indexRef.current -= 1;
      restoreFromHistory(indexRef.current, onRestored);
      setCanUndo(indexRef.current > 0);
      setCanRedo(true);
    },
    [restoreFromHistory]
  );

  const redo = useCallback(
    (onRestored) => {
      if (indexRef.current >= historyRef.current.length - 1) return;
      indexRef.current += 1;
      restoreFromHistory(indexRef.current, onRestored);
      setCanUndo(true);
      setCanRedo(indexRef.current < historyRef.current.length - 1);
    },
    [restoreFromHistory]
  );


  const resetHistory = useCallback(() => {
    historyRef.current = [];
    indexRef.current = -1;
    setCanUndo(false);
    setCanRedo(false);
  }, []);

  return { canUndo, canRedo, pushHistory, undo, redo, resetHistory };
}
