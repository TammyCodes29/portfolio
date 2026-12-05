"use client";
export default function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <article
      className={`spotlight rounded-2xl border border-white/10 bg-white/[0.03] ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </article>
  );
}
