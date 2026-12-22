import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

interface Props { title: string; onClose: () => void; children: ReactNode; className?: string; style?: CSSProperties }

export function Modal({ title, onClose, children, className, style }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; });
  useEffect(() => {
    const before = document.activeElement;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (before instanceof HTMLElement) before.focus();
    };
  }, []);
  return (
    <div className={`modal-back${className ? ` ${className}` : ''}`} style={style} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={box}>
        <header className="modal-head">
          <h2>{title}</h2>
          <button className="close" onClick={onClose} aria-label="Chiudi">×</button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
