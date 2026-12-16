// -----------------------------------------------------------------------------
// Small label above section headings: "(02) — What I do".
// Same sans font, tiny, wide letter-spacing. `dark` for use on dark sections.
// -----------------------------------------------------------------------------

export default function Eyebrow({ index, children, dark = false }: { index: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      data-reveal
      className={`flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase ${dark ? "text-white/55" : "text-[#0b0a08]/55"}`}
    >
      <span className={dark ? "text-[#f5c400]" : "text-[#0b0a08]"}>({index})</span>
      <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-white/25" : "bg-[#0b0a08]/25"}`} />
      {children}
    </p>
  );
}
