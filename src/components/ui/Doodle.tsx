type P = { className?: string; strokeWidth?: number };

/** Cookie desenhado em traço — mesma linguagem da ilustração da marca */
export function CookieDoodle({ className, strokeWidth = 3 }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M50 6c9 0 13 5 20 6 8 2 13 7 16 14 3 8 8 12 7 22-1 9-6 12-8 20-3 9-9 14-17 17-9 3-12 8-22 7-9-1-12-6-20-9-8-4-13-9-15-17-2-9-7-12-6-22 1-9 6-13 10-20 4-8 10-12 18-14 6-2 9-4 17-4Z" />
      <path d="M30 30c3-1 6 1 5 4s-5 3-6 1 0-4 1-5Z" />
      <path d="M60 24c3 0 5 3 3 5s-6 1-5-2c0-2 1-3 2-3Z" />
      <path d="M70 52c3-1 6 2 4 5s-6 1-6-1 1-4 2-4Z" />
      <path d="M44 56c3-1 6 1 5 4s-5 4-7 1c-1-2 0-4 2-5Z" />
      <path d="M26 62c2 0 4 2 3 4s-4 2-5 0 0-4 2-4Z" />
      <path d="M52 78c2-1 5 1 4 3s-4 3-5 1 0-3 1-4Z" />
    </svg>
  );
}

/** Brownie desenhado em traço (empilhado) */
export function BrownieDoodle({ className, strokeWidth = 3 }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 44l38-14 36 12-38 15-36-13Z" />
      <path d="M14 44v14l36 14v-15" />
      <path d="M88 42v14L50 72" />
      <path d="M22 66v12l30 12 34-14V63" />
      <path d="M30 47c4-2 8-1 10 1M58 40c4-1 8 0 10 2" />
    </svg>
  );
}

/** Seta manuscrita para anotações */
export function HandArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
      <path d="M6 8c18 2 40 10 52 34" />
      <path d="M46 40l12 3 3-13" />
    </svg>
  );
}
