/** The two-line name. Papyrus where the device has it, otherwise Almendra (app/fonts.css). */
export function Wordmark({ className }: { className: string }) {
  return <span className={`wordmark ${className}`}><span>Students’ Gymkhana</span> <span>IIT Kanpur</span></span>;
}
