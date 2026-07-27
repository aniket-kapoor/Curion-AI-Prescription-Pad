import { btnGhost, btnPrimary } from "../../styles/sharedStyles";

/**
 * variant="ghost" (default) - outlined, neutral action (Clear, Back, etc.)
 * variant="primary" - filled teal, the "main" action (Done, Approve, etc.)
 */
export default function Button({ variant = "ghost", style, ...props }) {
  const base = variant === "primary" ? btnPrimary : btnGhost;
  return <button {...props} style={{ ...base, ...style }} />;
}
