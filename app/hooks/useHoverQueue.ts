import { useEffect, useState } from "react";
import type { TransitionEvent } from "react";

const CYCLE_MS = 2000;
const WINDOW = [-1, 0, 1, 2];

/**
 * Avança um passo a cada `cycleMs` enquanto `hovering` for true, animando a
 * esteira uma linha por vez. O passo é absoluto entre ciclos (não reinicia a
 * cada volta), então as linhas mantêm a identidade e a animação flui sem
 * remontar. Ao sair do hover, a esteira volta ao início. Passe o
 * `onTransitionEnd` da trilha para `handleTransitionEnd`.
 */
export function useHoverQueue<T>(
  items: readonly T[],
  hovering: boolean,
  cycleMs = CYCLE_MS,
) {
  const [step, setStep] = useState(0);
  const [sliding, setSliding] = useState(false);

  useEffect(() => {
    if (!hovering) {
      setStep(0);
      setSliding(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setSliding(true);
    const id = setInterval(() => setSliding(true), cycleMs);
    return () => clearInterval(id);
  }, [hovering, cycleMs]);

  function advance() {
    setStep((current) => current + 1);
    setSliding(false);
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    advance();
  }

  const rows = WINDOW.map((offset) => {
    const index = step + offset;
    return {
      index,
      item: items[((index % items.length) + items.length) % items.length],
      position: offset + 1,
    };
  });

  return { rows, sliding, handleTransitionEnd };
}
