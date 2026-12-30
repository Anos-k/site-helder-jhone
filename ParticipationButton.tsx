import { WHATSAPP_GROUP_URL } from "../data/content";

interface ParticipationButtonProps {
  className?: string;
  arrow?: "↗" | "→";
  label?: string;
}

export function ParticipationButton({
  className = "button",
  arrow = "↗",
  label = "SIM, QUERO PARTICIPAR",
}: ParticipationButtonProps) {
  return (
    <a
      className={className}
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      <span aria-hidden="true">{arrow}</span>
    </a>
  );
}
