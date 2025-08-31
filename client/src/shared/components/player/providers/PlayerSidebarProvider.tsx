import { createContext, useContext, useState, type FC, type PropsWithChildren } from 'react';

interface PlayerSidebarContext {
  openSidebar: () => void;
  closeSidebar: () => void;
  isOpen: boolean;
}

const playerSidebarContext = createContext<PlayerSidebarContext>({} as PlayerSidebarContext);

export const PlayerSidebarProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openSidebar = () => setIsOpen(true);
  const closeSidebar = () => setIsOpen(false);

  return (
    <playerSidebarContext.Provider value={{ openSidebar, closeSidebar, isOpen }}>
      {children}
    </playerSidebarContext.Provider>
  );
};

export const usePlayerSidebar = () => {
  const data = useContext(playerSidebarContext);

  if (!data) {
    throw new Error('usePlayerSidebar can be used only inside of PlayerSidebarProvider');
  }

  return data;
};
