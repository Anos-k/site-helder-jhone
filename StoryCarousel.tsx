import { useCallback, useEffect, useRef, useState } from "react";
import { DEPOIMENTOS_URL, STORIES } from "../data/content";

export function StoryCarousel() {
  const [current, setCurrent] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [minHeight, setMinHeight] = useState<number>(620);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const stopVideo = useCallback(() => {
    setPlayingIndex(null);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      stopVideo();
      setCurrent((index + STORIES.length) % STORIES.length);
    },
    [stopVideo]
  );

  const move = useCallback(
    (step: number) => {
      stopVideo();
      setCurrent((prev) => (prev + step + STORIES.length) % STORIES.length);
    },
    [stopVideo]
  );

  const measureActive = useCallback(() => {
    const activeEl = cardRefs.current[current];
    if (activeEl && activeEl.offsetHeight > 0) {
      setMinHeight(activeEl.offsetHeight + 12);
    }
  }, [current]);

  useEffect(() => {
    measureActive();
    const raf = requestAnimationFrame(measureActive);
    window.addEventListener("resize", measureActive);

    const activeEl = cardRefs.current[current];
    let observer: ResizeObserver | null = null;
    if (activeEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureActive);
      observer.observe(activeEl);
    }

    if (document.fonts) {
      document.fonts.ready.then(measureActive);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measureActive);
      observer?.disconnect();
    };
  }, [measureActive, current, playingIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      move(1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  };

  const prevIndex = (current - 1 + STORIES.length) % STORIES.length;
  const nextIndex = (current + 1) % STORIES.length;

  return (
    <section className="section" id="historias">
      <div className="wrap">
        <p className="eyebrow">Histórias de alunos da Comunidade</p>
        <div className="intro">
          <h2>
            Por trás dos números,
            <br />
            uma vida acontecendo.
          </h2>
          <p>
            Casa própria, mais tempo com a família e planos que saíram do papel.
            Cada pessoa partiu de um lugar diferente.
          </p>
        </div>

        <div
          className="storycarousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Histórias de alunos"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="stories" style={{ minHeight: `${minHeight}px` }}>
            {STORIES.map((story, i) => {
              const isActive = i === current;
              const isPrev = i === prevIndex;
              const isNext = i === nextIndex;
              const stateClass = isActive
                ? "active"
                : isPrev
                ? "previous"
                : isNext
                ? "next"
                : "";
              const isPlaying = playingIndex === i && isActive;

              return (
                <article
                  key={story.videoId}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className={`story ${stateClass}`.trim()}
                  aria-hidden={!isActive}
                  onClick={!isActive && (isPrev || isNext) ? () => goTo(i) : undefined}
                >
                  {isPlaying ? (
                    <iframe
                      className="inlinevideoplayer"
                      src={`https://www.youtube.com/embed/${story.videoId}?autoplay=1&rel=0&playsinline=1`}
                      title={`Depoimento de ${story.person}`}
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <button
                      type="button"
                      className="thumb"
                      aria-label={`Assistir ao depoimento de ${story.person}`}
                      onClick={() => isActive && setPlayingIndex(i)}
                      tabIndex={isActive ? 0 : -1}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${story.videoId}/hqdefault.jpg`}
                        alt={`Miniatura do depoimento de ${story.person}`}
                        loading="lazy"
                        onLoad={measureActive}
                      />
                      <span className="play" aria-hidden="true">
                        ▶
                      </span>
                      <span className="tag">{story.tag}</span>
                    </button>
                  )}

                  <div className="storybody">
                    <p className="person">{story.person}</p>
                    <h3>{story.title}</h3>
                    <p>{story.description}</p>
                    <div className="balance">
                      <strong>{story.balance}</strong>
                      <span>{story.balanceNote}</span>
                    </div>
                    <button
                      type="button"
                      className="watch"
                      onClick={() => {
                        if (!isActive) return;
                        setPlayingIndex((prev) => (prev === i ? null : i));
                      }}
                      tabIndex={isActive ? 0 : -1}
                    >
                      {isPlaying ? "Fechar vídeo ×" : "Conheça a história ↗"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="carouselcontrols">
            <button
              type="button"
              className="storyprev"
              aria-label="Depoimento anterior"
              onClick={() => move(-1)}
            >
              ←
            </button>
            <span className="storyposition" aria-live="polite">
              {current + 1} / {STORIES.length}
            </span>
            <button
              type="button"
              className="storynext"
              aria-label="Próximo depoimento"
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        </div>

        <p className="disclosure">
          Valores declarados pelos alunos em cada depoimento, arredondados. A
          evolução do patrimônio inclui novos aportes e pode incluir retiradas;
          não representa rentabilidade nem garantia de resultados.
        </p>

        <div className="morestories">
          <a
            className="button"
            href={DEPOIMENTOS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            VER MAIS DEPOIMENTOS ↗
          </a>
        </div>
      </div>
    </section>
  );
}
