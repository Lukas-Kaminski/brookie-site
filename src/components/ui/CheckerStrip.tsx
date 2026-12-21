export function CheckerStrip({ className = "", sq = 22 }: { className?: string; sq?: number }) {
  return <div aria-hidden className={`checker ${className}`} style={{ ["--sq" as string]: `${sq}px` }} />;
}
