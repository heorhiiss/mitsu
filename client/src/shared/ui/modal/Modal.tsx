import { type FC, type ReactNode, useEffect } from 'react';
import { Portal } from '../portal/Portal';
import './Modal.css';

interface Props {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

const Modal: FC<Props> = ({ children, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') onClose();
    };

    window.addEventListener('keyup', handleKeyDown);

    return () => window.removeEventListener('keyup', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  return (
    <Portal>
      <div className="modal-backdrop" onClick={onClose} />
      {children}
    </Portal>
  );
};

export default Modal;
