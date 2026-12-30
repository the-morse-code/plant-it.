import { MARQUEE_PHRASES } from "../data/catalog";

export function MarqueeStrip() {
  const renderPhraseGroup = (prefix: string) =>
    [0, 1, 2, 3].map((repeatIdx) => (
      <div key={`${prefix}-${repeatIdx}`} className="flex shrink-0 items-center">
        {MARQUEE_PHRASES.map((phrase) => (
          <span
            key={`${prefix}-${repeatIdx}-${phrase}`}
            className="flex items-center font-serif text-lg italic tracking-[0.02em] text-[#7A6B63] md:text-[21px]"
          >
            <span className="px-6 md:px-8">{phrase}</span>
            <span aria-hidden="true" className="text-[#9E6B55]/70">
              ·
            </span>
          </span>
        ))}
      </div>
    ));

  return (
    <section
      aria-label="Craft highlights"
      className="marquee-wrapper overflow-hidden border-y border-[#3B2F2F]/15 bg-[#F4F0E6] py-4 md:py-5"
    >
      <div className="marquee-track">
        {renderPhraseGroup("a")}
        <div aria-hidden="true" className="flex shrink-0">
          {renderPhraseGroup("b")}
        </div>
      </div>
    </section>
  );
}
