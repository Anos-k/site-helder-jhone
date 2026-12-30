import { useEffect, useRef } from "react";

interface ProofLightboxProps {
  proof: { src: string; alt: string } | null;
  onClose: () => void;
}

export function ProofLightbox({ proof, onClose }: ProofLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (proof && !dialog.open) {
      dialog.showModal();
    } else if (!proof && dialog.open) {
      dialog.close();
    }
  }, [proof]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target !== dialogRef.current) return;
    const rect = dialogRef.current.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="proofdialog"
      aria-label="Print de conquista de aluno"
      onClick={handleBackdropClick}
      onClose={onClose}
      onCancel={onClose}
    >
      <button
        className="closeproof"
        type="button"
        aria-label="Fechar imagem"
        onClick={onClose}
      >
        ×
      </button>
      {proof && <img src={proof.src} alt={proof.alt} />}
      <p>Print original compartilhado pelo aluno.</p>
    </dialog>
  );
}
