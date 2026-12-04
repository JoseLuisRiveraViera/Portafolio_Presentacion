import { Fragment, type ReactNode } from "react";

/**
 * Splits a heading into masked words that PortfolioMotion raises one after another
 * (`data-reveal="words"` on the heading). Screen readers get the sentence in one piece.
 */
export function RevealWords({ text, suffix }: { text: string; suffix?: ReactNode }) {
  const words = text.split(/\s+/).filter(Boolean);
  const last = words.length - 1;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className="reveal-word">
              <span>{word}{index === last ? suffix : null}</span>
            </span>
            {index < last ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
