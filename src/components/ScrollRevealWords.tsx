interface ScrollRevealWordsProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
}

export default function ScrollRevealWords({
  text,
  className = "",
  highlightWords = [],
  highlightClass = "",
}: ScrollRevealWordsProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?:;]/g, "");
        const isHighlighted = highlightWords.includes(clean);
        return (
          <span key={`${word}-${idx}`} className="word-mask">
            <span
              className={`word-inner ${isHighlighted ? highlightClass : ""}`}
              style={{ "--word-i": idx } as React.CSSProperties}
            >
              {word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </span>
  );
}
