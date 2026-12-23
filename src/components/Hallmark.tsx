/**
 * Σφραγίδα καθαρότητας, όπως αυτή που είναι χαραγμένη μέσα στα κοσμήματα (585, 750, 916…).
 * Είναι το χαρακτηριστικό στοιχείο του site: δείχνει πραγματική πληροφορία, όχι διακόσμηση.
 */
export default function Hallmark({ value, tone = "light", size = "md" }: { value: string | number; tone?: "light" | "dark" | "navy"; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-7 min-w-[3.25rem] text-[13px]",
    md: "h-9 min-w-[4rem] text-[15px]",
    lg: "h-14 min-w-[6.5rem] text-[24px]",
  };
  const tones = {
    light: "border-gold/70 text-gold bg-white/60 shadow-[inset_0_0_0_3px_rgba(255,255,255,.9),inset_0_0_0_4px_rgba(168,123,34,.35)]",
    dark: "border-brass/70 text-brass bg-white/5 shadow-[inset_0_0_0_3px_rgba(18,59,46,1),inset_0_0_0_4px_rgba(226,199,127,.35)]",
    navy: "border-brass/70 text-brass bg-white/5 shadow-[inset_0_0_0_3px_rgba(22,50,92,1),inset_0_0_0_4px_rgba(226,199,127,.35)]",
  };
  return (
    <span
      aria-hidden="true"
      className={`num inline-flex shrink-0 items-center justify-center rounded-[50%] border-2 px-3 font-display tracking-wide ${sizes[size]} ${tones[tone]}`}
    >
      {value}
    </span>
  );
}
