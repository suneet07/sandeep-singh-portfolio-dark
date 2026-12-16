// -----------------------------------------------------------------------------
// <Accent text="that *grow* online" />
// Renders a string where *starred* words get the accent treatment.
// One font family across the site (Geist), so the accent is colour, not a
// different typeface:
//   - default (light sections): a yellow marker stroke behind the word
//   - `accentClass` given (dark sections): that class is used instead,
//     e.g. "text-[#f5c400]" to colour the word yellow.
// -----------------------------------------------------------------------------

export default function Accent({ text, accentClass }: { text: string; accentClass?: string }) {
  // "a *b* c" → ["a ", "b", " c"]: odd indexes are the starred words.
  const parts = text.split("*");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <em key={index} className={`not-italic ${accentClass ?? "accent-mark"}`}>
            {part}
          </em>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}
