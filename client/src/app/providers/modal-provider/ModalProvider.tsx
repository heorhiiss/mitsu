import { createContext, type FC, type ReactNode, useContext, useMemo, useState } from 'react';
import Modal from '../../../shared/ui/modal/Modal';

export interface ModalProviderProps {
  children: ReactNode;
}

export interface ModalContext {
  openModal: (element: ReactNode, config?: ModalConfiguration) => void;
  closeModal: () => void;
}

export interface ModalConfiguration {
  scrollable?: boolean;
}

const modalContext = createContext<ModalContext>({
  openModal: () => {},
  closeModal: () => {},
});

const ModalProvider: FC<ModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [element, setElement] = useState<ReactNode>(null);
  const [configuration, setConfiguration] = useState<ModalConfiguration | null>(null);

  const openModal = (element: ReactNode, modalConfiguration?: ModalConfiguration) => {
    setIsOpen(true);
    setElement(element);
    if (modalConfiguration) setConfiguration(modalConfiguration);
  };

  const closeModal = () => {
    setIsOpen(false);
    setConfiguration(null);
  };

  const value = useMemo(
    () => ({
      openModal,
      closeModal,
    }),
    [],
  );

  return (
    <modalContext.Provider value={value}>
      <Modal isOpen={isOpen} onClose={closeModal} {...configuration}>
        {element}
      </Modal>
      {children}
    </modalContext.Provider>
  );
};

ModalProvider.displayName = 'ModalProvider';

export const useModal = () => {
  const modalData = useContext(modalContext);

  if (!modalData) {
    throw new Error('useModal must be used within ModalProvider');
  }

  return modalData;
};

export default ModalProvider;
