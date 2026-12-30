import { REGULAMENTO_URL, VALUE_CARDS, type BenefitIconKey } from "../data/content";
import { ParticipationButton } from "./ParticipationButton";

function BenefitIcon({ icon }: { icon: BenefitIconKey }) {
  switch (icon) {
    case "gps":
      return (
        <svg
          className="benefiticon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "coin":
      return (
        <svg
          className="benefiticon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v10m3-8c-1-2-6-2-6 1s6 1 6 4-5 3-6 1" />
        </svg>
      );
    case "globe":
      return (
        <svg
          className="benefiticon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18M5 7h14M5 17h14" />
        </svg>
      );
    case "shield":
      return (
        <svg
          className="benefiticon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6" />
        </svg>
      );
    case "house":
      return (
        <svg
          className="benefiticon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 11l9-8 9 8M5 10v11h14V10M9 21v-8h6v8" />
        </svg>
      );
  }
}

export function ValueStack() {
  return (
    <section className="section finalcall" id="inscricao">
      <div className="wrap">
        <p className="eyebrow">TUDO REUNIDO NA SUA CYBER WEEK</p>
        <h2>
          Uma inscrição.
          <br />
          Cinco anos pela frente.
        </h2>
        <p>Veja tudo o que faz parte da sua participação nesta Cyber Week.</p>

        <div className="valuecards">
          {VALUE_CARDS.map((card) => (
            <details key={card.num} className="valuecard">
              <summary>
                <div className="valuecardtop">
                  <span className="valuenum">{card.num}</span>
                  <BenefitIcon icon={card.icon} />
                </div>
                <h3>{card.title}</h3>
                <div className="itemincluded">{card.includedLabel}</div>
                <span className="valuetag">{card.tag}</span>
                <span className="valuehint">
                  <span>Ver detalhes</span> <b>↗</b>
                </span>
              </summary>
              <div className="valuedetails">
                <p>
                  {card.details}
                  {card.showRegulamento && (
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
              </div>
            </details>
          ))}
        </div>

        <div className="finalpricing">
          <p className="eyebrow">TUDO INCLUÍDO NA COMUNIDADE ATO</p>
          <p className="finalstack-pill">
            GPS 5 ANOS + COMUNIDADE + LIVES + SUPORTE
          </p>
          <p className="finalstack-sub">
            Mais Os Segredos do Milhão, Investidor Internacional 2.0, Selo do
            Primeiro Ato e o sorteio da casa de R$ 300 mil.
          </p>

          <div className="blackdivider">
            <span>NESTA CYBER WEEK</span>
          </div>

          <h3 className="packageheadline">
            Entre no grupo oficial e dê o seu primeiro passo.
          </h3>

          <ParticipationButton
            className="button signupdraft"
            arrow="↗"
            label="SIM, QUERO PARTICIPAR"
          />

          <div className="garantia">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6" />
            </svg>
            <div>
              <strong>Entrada direta pelo grupo no WhatsApp</strong>
              <p>
                Você entra no grupo oficial da Comunidade ATO e recebe todas as
                orientações da equipe diretamente, sem burocracia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
