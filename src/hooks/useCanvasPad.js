import { useRef, useState, useEffect, useCallback } from "react";
import useCanvasHistory from "./useCanvasHistory";

/**

 *
 * @param {object} params
 * @param {"pen"|"eraser"} params.tool
 * @param {number} params.contentHeight - height in px of the scrollable writing surface
 * @param {number} [params.maxHistory=60]
 */
export default function useCanvasPad({ tool, contentHeight, maxHistory = 60 }) {
  const canvasRef = useRef(null);
  const canvasFrameRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  const [hasInk, setHasInk] = useState(false);

  const configureContext = useCallback(
    (ctx) => {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 22;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = "#1d3557";
        ctx.lineWidth = 2.4;
      }
    },
    [tool]
  );

  const { canUndo, canRedo, pushHistory, undo, redo, resetHistory } = useCanvasHistory({
    canvasRef,
    canvasFrameRef,
    configureContext,
    maxHistory,
  });

  const sizeCanvasToFrame = useCallback(
    (preserve = true) => {
      const canvas = canvasRef.current;
      const frame = canvasFrameRef.current;
      if (!canvas || !frame) return;

      const rect = frame.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      const prev = preserve ? canvas.toDataURL() : null;

      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      const ctx = canvas.getContext("2d");
      ctx.scale(ratio, ratio);
      configureContext(ctx);

      if (prev && prev !== "data:,") {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
        img.src = prev;
      }
    },
    [configureContext]
  );


  useEffect(() => {
    sizeCanvasToFrame(false);
    pushHistory();
    const handleResize = () => sizeCanvasToFrame(true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    
  }, []);


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    configureContext(canvas.getContext("2d"));
  }, [tool, configureContext]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDraw = (e) => {
    e.preventDefault();
    isDrawingRef.current = true;
    lastPointRef.current = getPoint(e);
    // draw a "dot" so a single tap/click still leaves a mark
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(lastPointRef.current.x + 0.1, lastPointRef.current.y + 0.1);
    ctx.stroke();
    setHasInk(true);
  };

  const draw = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext("2d");
    const point = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPointRef.current = point;
  };

  const stopDraw = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    pushHistory();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const ratio = window.devicePixelRatio || 1;
    ctx.scale(ratio, ratio);
    configureContext(ctx);
    setHasInk(false);
    pushHistory(); // clearing is itself undoable
  };


  const resetAll = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ratio = window.devicePixelRatio || 1;
      ctx.scale(ratio, ratio);
      configureContext(ctx);
    }
    resetHistory();
    pushHistory();
    setHasInk(false);
  };

  const undoWithInkSync = () => undo((stillHasInk) => setHasInk(stillHasInk));
  const redoWithInkSync = () => redo((stillHasInk) => setHasInk(stillHasInk));

  const nudgeScroll = (amount) => {
    scrollWrapperRef.current?.scrollBy({ top: amount, behavior: "smooth" });
  };

  const getImageDataUrl = () => canvasRef.current?.toDataURL("image/png");

  return {
    refs: { canvasRef, canvasFrameRef, scrollWrapperRef },
    state: { hasInk, canUndo, canRedo },
    handlers: { startDraw, draw, stopDraw },
    actions: { undo: undoWithInkSync, redo: redoWithInkSync, clear, resetAll, nudgeScroll },
    getImageDataUrl,
    contentHeight,
  };
}
