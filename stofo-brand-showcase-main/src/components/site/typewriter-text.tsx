import { useEffect, useState } from "react";

export function TypewriterText({
  phrases,
  className,
  typingSpeed = 52,
  deletingSpeed = 28,
  pauseMs = 1700,
}: {
  phrases: readonly string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}) {
  const firstPhrase = phrases[0] ?? "";
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(firstPhrase);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setDisplayed(firstPhrase);
    setPhraseIndex(0);
    setIsDeleting(false);
  }, [firstPhrase]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length <= 1) return;

    const currentPhrase = phrases[phraseIndex % phrases.length] ?? firstPhrase;

    if (!isDeleting && displayed === currentPhrase) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = window.setTimeout(
      () => {
        if (isDeleting) {
          setDisplayed(currentPhrase.slice(0, Math.max(0, displayed.length - 1)));
        } else {
          setDisplayed(currentPhrase.slice(0, displayed.length + 1));
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    );

    return () => window.clearTimeout(timeout);
  }, [
    displayed,
    isDeleting,
    phraseIndex,
    phrases,
    firstPhrase,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    reducedMotion,
  ]);

  return (
    <span className={className}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.05em] w-[2.5px] translate-y-[0.12em] animate-pulse bg-brand-red"
      />
    </span>
  );
}
