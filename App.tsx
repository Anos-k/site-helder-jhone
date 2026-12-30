import { useEffect, useRef, useState } from "react";
import {
  ASSETS,
  BENEFITS,
  COMMUNITY_STEPS,
  FAQ_ITEMS,
  GPS_STEPS,
  HERO_VIDEO_EMBED_URL,
  NUMBERS,
  OFFER_ONE_ITEMS,
  PROOF_SCREENSHOTS,
  REGULAMENTO_URL,
  WHATSAPP_GROUP_URL,
} from "./data/content";
import { MarqueeBar } from "./components/MarqueeBar";
import { ParticipationButton } from "./components/ParticipationButton";
import { ProofLightbox } from "./components/ProofLightbox";
import { StoryCarousel } from "./components/StoryCarousel";
import { ValueStack } from "./components/ValueStack";

export function App() {
  const [showAllProofs, setShowAllProofs] = useState(false);
  const [selectedProof, setSelectedProof] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const heroCtaRef = useRef<HTMLAnchorElement | null>(null);
  const finalPricingRef = useRef<HTMLDivElement | null>(null);
  const fechamentoRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const isVisible = (el: Element | null) => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const updateScrollState = () => {
      const heroEl = heroCtaRef.current;
      if (!heroEl) return;

      const passedHero = heroEl.getBoundingClientRect().bottom < 0;
      const showStickyBar =
        passedHero &&
        !isVisible(finalPricingRef.current) &&
        !isVisible(fechamentoRef.current);

      const barra = document.querySelector(".barrafixa");
      barra?.classList.toggle("on", showStickyBar);
      document.body.classList.toggle("combarra", showStickyBar);
      document.body.classList.toggle("rolou", passedHero);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      document.body.classList.remove("combarra", "rolou");
    };
  }, []);

  const visibleProofs = showAllProofs
    ? PROOF_SCREENSHOTS
    : PROOF_SCREENSHOTS.filter((item) => !item.extra);

  return (
    <>
      <MarqueeBar />

      <main>
        {/* 1. HERO SECTION */}
        <section className="hero">
          <header>
            <div className="brandlock">
              <b>ATO</b>
              <span>
                CYBER WEEK
                <br />
                <em>COMUNIDADE ATO</em>
              </span>
            </div>
            <a className="edition" href="#oferta">
              VER A OFERTA
            </a>
          </header>

          <div className="wrap herocenter">
            <p className="campaignbadge" id="bf-badge">
              <i aria-hidden="true" />
              <span>A BLACK ACABOU, MAS EU REABRI POR POUCOS DIAS.</span>
            </p>

            <h1 id="bf-headline">
              AINDA DÁ TEMPO DE CONCORRER
              <br />
              <em>A UMA CASA DE R$&nbsp;300&nbsp;MIL.</em>
            </h1>

            <h2 className="herosub">
              E garanta 5 anos de GPS da Liberdade Financeira com a Comunidade
              ATO.
            </h2>

            <p className="herodesc">
              Preparei esta apresentação para te mostrar, com calma, tudo o que
              entra nesta Cyber Week.
            </p>

            <div
              className="salesvideo pandahero"
              id="apresentacao"
              aria-label="Vídeo de apresentação da Comunidade ATO"
            >
              <iframe
                id="panda-f6a877f4-5bf4-4ba1-b5b5-78d779b5b4e5"
                title="Apresentação Cyber Week Comunidade ATO com Helder Jhones"
                src={HERO_VIDEO_EMBED_URL}
                allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture"
                allowFullScreen
              />
            </div>

            <a
              ref={heroCtaRef}
              className="button herocta"
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>SIM, QUERO PARTICIPAR</span>
              <span aria-hidden="true">↗</span>
            </a>

            <p className="fine herofine">
              Participação pelo grupo oficial no WhatsApp · Prêmio em dinheiro
              conforme regulamento ·{" "}
              <a
                href={REGULAMENTO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Regulamento do sorteio ↗
              </a>
            </p>
          </div>
        </section>

        {/* 2. NUMBERS SECTION */}
        <section
          className="numeros"
          id="numeros"
          aria-label="A Comunidade em números"
          style={
            { "--foto": `url('${ASSETS.numerosBg}')` } as React.CSSProperties
          }
        >
          <div className="wrap numerosgrid">
            {NUMBERS.map((item) => (
              <div key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. OFFER SUMMARY PANEL */}
        <section className="section offerone" id="oferta">
          <div className="wrap">
            <div className="offeronepanel">
              <div className="offeronebrand">
                COMUNIDADE <b>ATO</b>
              </div>
              <p className="eyebrow">CYBER WEEK</p>
              <h2>
                5 ANOS
                <span>DE GPS DA LIBERDADE FINANCEIRA</span>
              </h2>
              <p className="offeroneintro">
                GPS, comunidade, lives e suporte por cinco anos.
                <br />E quem entrar agora concorre a uma casa de R$ 300 mil.
              </p>

              <ul className="offeronelist">
                {OFFER_ONE_ITEMS.map((item) => (
                  <li key={item.title}>
                    <span className="offeronecheck" aria-hidden="true">
                      ✓
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                    <span className="offeroneicon" aria-hidden="true">
                      {item.icon}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="offeronehouse">
                <img
                  src={ASSETS.house}
                  alt="Casa ilustrativa do sorteio"
                  loading="lazy"
                />
                <div>
                  <small>CONCORRA A UMA CASA DE</small>
                  <strong>R$ 300 MIL</strong>
                  <small className="casadia">
                    SORTEIO CONFORME REGULAMENTO
                  </small>
                </div>
                <span aria-hidden="true">↗</span>
              </div>

              <p className="offeronelegal">
                Imagem ilustrativa.{" "}
                <a
                  href={REGULAMENTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Regulamento do sorteio ↗
                </a>
              </p>

              <div className="offeronepricing">
                <ParticipationButton
                  className="button offeronebutton"
                  arrow="→"
                  label="SIM, QUERO PARTICIPAR"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. HELDER JHONES PRESENTATION / CARTA */}
        <section className="section carta" id="comunidade">
          <div className="wrap">
            <div className="cartagrid">
              <figure className="cartafoto">
                <img
                  src={ASSETS.helderCarta}
                  alt="Helder Jhones no palco do evento de 17 de outubro"
                  loading="lazy"
                />
              </figure>

              <div className="cartatexto">
                <p className="eyebrow">PARA QUEM ESTÁ CHEGANDO AGORA</p>
                <h2>Tudo começou com 100 reais, um mapa e quatro alunos.</h2>
                <p>
                  Eu sou o Helder Jhones. Comecei a investir com 100 reais. Anos
                  depois, fiz um mapa para ajudar um amigo a saber onde colocar
                  o dinheiro dele. Aquele mapa virou o GPS da Liberdade
                  Financeira, e aqueles primeiros alunos viraram uma comunidade
                  de mais de 31 mil pessoas.
                </p>
                <p>
                  Hoje, 1.700 delas estão a caminho do milhão. É gente do Brasil
                  real, que aprendeu a se pagar primeiro, todo mês, uma meta de
                  cada vez. E todo mês eu pego o telefone e ligo para quem
                  chegou lá.
                </p>
                <p>
                  Agora esse trabalho ganhou um nome: <b>ATO</b>. A gente
                  acolhe, traduz e orienta. E quem entra nesta Cyber Week está
                  com a gente desde o primeiro ato.
                </p>
                <p className="assinatura">Helder Jhones</p>
              </div>
            </div>

            <div className="communitysteps">
              {COMMUNITY_STEPS.map((step) => (
                <article key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. GPS DA LIBERDADE FINANCEIRA */}
        <section className="section gpscomo" id="gps">
          <div className="wrap gpsgrid">
            <div className="gpscopy">
              <p className="eyebrow">O QUE É O GPS DA LIBERDADE FINANCEIRA</p>
              <h2>
                Você diz quanto tem.
                <br />
                <span>O GPS diz onde colocar.</span>
              </h2>
              <p className="gpsintro">
                O GPS é um aplicativo para o celular, o computador ou o tablet,
                que eu e a minha equipe desenvolvemos há sete anos. Não é um
                curso para assistir e esquecer: ele acompanha o seu dinheiro mês
                a mês.
              </p>

              <ol className="gpspassos">
                {GPS_STEPS.map((step) => (
                  <li key={step.title}>
                    <b>{step.title}</b>
                    <span>{step.description}</span>
                  </li>
                ))}
              </ol>
            </div>

            <figure className="gpstela">
              <div className="celular">
                <img
                  src={ASSETS.gpsPhone}
                  alt="Tela do GPS da Liberdade Financeira com uma meta concluída"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* 6. STUDENT GPS PROOFS MASONRY */}
        <section className="section gpsproofsection" id="provas-gps">
          <div className="wrap">
            <p className="eyebrow">NA PRÁTICA, UMA META DE CADA VEZ</p>
            <h2>
              Quem usa o GPS
              <br />
              também compartilha suas conquistas.
            </h2>
            <p className="proofintro">
              Cada print é uma meta batida no GPS e compartilhada por quem está
              na Comunidade. Tem meta de R$ 1 mil e tem meta de R$ 800 mil: cada
              pessoa parte de onde está.
            </p>

            <div className="proofmasonry">
              {visibleProofs.map((proof) => (
                <button
                  key={proof.src}
                  className="gpsproof"
                  type="button"
                  aria-label={proof.label}
                  onClick={() =>
                    setSelectedProof({ src: proof.src, alt: proof.alt })
                  }
                >
                  <img src={proof.src} alt={proof.alt} loading="lazy" />
                  <span>Ampliar ↗</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="button moreproofs"
              aria-expanded={showAllProofs}
              onClick={() => setShowAllProofs((prev) => !prev)}
            >
              {showAllProofs ? "MOSTRAR MENOS ↑" : "VER MAIS CONQUISTAS ↓"}
            </button>

            <p className="fine proofnote">
              Prints publicados pelos alunos, nas datas das publicações. O
              percentual mostra o progresso da meta, não a rentabilidade, e
              inclui novos aportes. Resultados passados não garantem resultados
              futuros.
            </p>
          </div>
        </section>

        {/* 7. HOUSE SWEEPSTAKES */}
        <section
          className="section houseblock"
          id="casa"
          style={
            {
              "--house-bg": `url('${ASSETS.houseBg}')`,
            } as React.CSSProperties
          }
        >
          <div className="wrap housegrid">
            <div className="housecopy">
              <p className="eyebrow">SÓ PARA QUEM ENTRAR NESTA CYBER WEEK</p>
              <h2>
                UMA CASA
                <br />
                DE R$ 300 MIL.
              </h2>
              <p className="casadata">SORTEIO CONFORME REGULAMENTO</p>
              <p className="housedescription">
                Depois da liberdade financeira, qual é o maior sonho do
                brasileiro? Ter um lugar que é seu, que ninguém tira de você.
                Por isso, quem entrar nesta Cyber Week concorre a uma casa de R$
                300 mil.
              </p>
              <ParticipationButton
                className="button"
                arrow="↗"
                label="SIM, QUERO PARTICIPAR"
              />
              <p className="fine">
                Imagem ilustrativa. Todas as regras estão no regulamento, para
                você conferir com calma.{" "}
                <a
                  href={REGULAMENTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ler o regulamento ↗
                </a>
              </p>
            </div>

            <figure className="housevisual">
              <img
                src={ASSETS.house}
                alt="Imagem ilustrativa de uma casa"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 8. COMPLETE BENEFITS DELIVERABLES */}
        <section className="section bonussection" id="beneficios">
          <div className="wrap">
            <p className="eyebrow">A OFERTA COMPLETA</p>
            <h2>
              O que você leva
              <br />
              ao entrar agora.
            </h2>
            <p className="bonusintro">
              Cinco anos de caminho, com tudo o que eu preparei para esta Cyber
              Week.
            </p>

            {BENEFITS.map((item) => (
              <div key={item.num}>
                <div className="bonusdivider">
                  <span>{item.num}</span>
                </div>
                <article className="bonusrow">
                  <div className="bonusart bonusartnew">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={1200}
                      height={1200}
                      loading="lazy"
                    />
                  </div>
                  <div className="bonuscopy">
                    <span className="bonuslabel">{item.label}</span>
                    <h3>{item.title}</h3>
                    <h4>{item.subtitle}</h4>
                    <p>{item.description}</p>
                    <div className="bonusvalue">
                      <b>{item.badge}</b>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* 9. STUDENT STORIES VIDEO CAROUSEL */}
        <StoryCarousel />

        {/* 10. VALUE STACK / PARTICIPATION SUMMARY */}
        <ValueStackWithRef refEl={finalPricingRef} />

        {/* 11. FAQ SECTION */}
        <section className="section faq" id="faq">
          <div className="wrap">
            <p className="eyebrow">DÚVIDAS FREQUENTES</p>
            <h2>Ainda tem dúvidas?</h2>

            {FAQ_ITEMS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>
                  {faq.answer}
                  {faq.showRegulamento && (
                    <>
                      {" "}
                      <a
                        href={REGULAMENTO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ler o regulamento ↗
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 12. CLOSING SECTION */}
        <section
          ref={fechamentoRef}
          className="fechamento"
          id="fechamento"
        >
          <div className="wrap fechagrid">
            <div className="fechatexto">
              <p className="eyebrow">UMA ÚLTIMA COISA</p>
              <h2>Eu não queria que você ficasse de fora disso.</h2>
              <p>
                Essa condição é desta Cyber Week. O selo do Primeiro Ato só
                existe uma vez, e a casa é só para quem entrar agora. Se fizer
                sentido para você, eu te espero do lado de dentro.
              </p>
              <ParticipationButton
                className="button"
                arrow="↗"
                label="SIM, QUERO PARTICIPAR"
              />
              <p className="assinatura">
                Um abraço,
                <br />
                Helder Jhones
              </p>
            </div>

            <figure className="fechafoto">
              <img
                src={ASSETS.helderFechamento}
                alt="Helder Jhones falando no palco"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <ProofLightbox
          proof={selectedProof}
          onClose={() => setSelectedProof(null)}
        />
      </main>

      {/* STICKY MOBILE BOTTOM BAR */}
      <div className="barrafixa">
        <div>
          <b>CYBER WEEK</b>
          <span>Comunidade ATO · Grupo Oficial</span>
        </div>
        <ParticipationButton
          className="button"
          arrow="↗"
          label="SIM, QUERO PARTICIPAR"
        />
      </div>

      {/* FOOTER */}
      <footer>
        HELDER JHONES · COMUNIDADE ATO · CYBER WEEK
        <br />
        <a href={REGULAMENTO_URL} target="_blank" rel="noopener noreferrer">
          Regulamento do sorteio ↗
        </a>
      </footer>

      {/* FLOATING WHATSAPP GROUP BUTTON */}
      <aside className="whatsappcontact" aria-label="Grupo oficial no WhatsApp">
        <span className="whatsapphover" role="tooltip" id="whatsapp-tooltip">
          Entrar no grupo oficial no WhatsApp
        </span>
        <a
          aria-describedby="whatsapp-tooltip"
          className="whatsappfloat"
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Entrar no grupo oficial no WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M26.5 15.5a11 11 0 0 1-16.2 9.7L4 27l1.7-6.1a11 11 0 1 1 20.8-5.4Z"
            />
            <path
              fill="currentColor"
              d="M11.3 9.4c-.5 0-1.6 1.1-1.6 2.5 0 3.6 5.3 8.7 8.9 8.7 1.4 0 2.7-1 2.7-1.6v-1.2l-3.4-1.6-1.2 1.5c-2-.8-3.3-2.2-4.1-4l1.4-1.3-1.5-3h-1.2Z"
            />
          </svg>
        </a>
      </aside>
    </>
  );
}

function ValueStackWithRef({
  refEl,
}: {
  refEl: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={refEl}>
      <ValueStack />
    </div>
  );
}

export default App;
