import { useEffect, useRef, useState } from "react";
import { MARQUEE_TEXT } from "../data/content";

export function MarqueeBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(4);
  const [duration, setDuration] = useState(26);

  useEffect(() => {
    const updateMarquee = () => {
      const bar = barRef.current;
      const group = groupRef.current;
      if (!bar || !group) return;

      const singleWidth = group.scrollWidth / Math.max(1, repeatCount);
      if (singleWidth <= 0) return;

      const needed = Math.min(
        12,
        Math.max(2, Math.ceil((bar.clientWidth + 120) / singleWidth))
      );
      if (needed !== repeatCount) {
        setRepeatCount(needed);
      }

      const halfTrackWidth = singleWidth * needed;
      setDuration(Math.max(14, halfTrackWidth / 65));
    };

    updateMarquee();
    window.addEventListener("resize", updateMarquee);
    if (document.fonts) {
      document.fonts.ready.then(updateMarquee);
    }
    return () => window.removeEventListener("resize", updateMarquee);
  }, [repeatCount]);

  const items = Array.from({ length: repeatCount });

  return (
    <div
      ref={barRef}
      className="campaignbar"
      id="bf-marquee"
      aria-label="Aviso da campanha Cyber Week"
    >
      <div
        className="bf-track"
        id="bf-track"
        style={
          { "--marquee-duration": `${duration}s` } as React.CSSProperties
        }
      >
        <div className="bf-group" ref={groupRef}>
          {items.map((_, i) => (
            <span key={i} className="bf-item">
              <span>{MARQUEE_TEXT}</span>
              <span className="bf-sep" aria-hidden="true">
                ⚠
              </span>
            </span>
          ))}
        </div>
        <div className="bf-group" aria-hidden="true">
          {items.map((_, i) => (
            <span key={i} className="bf-item">
              <span>{MARQUEE_TEXT}</span>
              <span className="bf-sep" aria-hidden="true">
                ⚠
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
