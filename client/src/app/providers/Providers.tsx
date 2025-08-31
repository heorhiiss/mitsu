import type { FC, PropsWithChildren } from 'react';
import { BrowserRouter } from 'react-router-dom';
import ModalProvider from './modal-provider/ModalProvider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { OpenMediaProvider } from './open-media-provider/OpenMediaProvider';

const queryClient = new QueryClient();

export const Providers: FC<PropsWithChildren> = ({ children }) => {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <OpenMediaProvider>
          <ModalProvider>{children}</ModalProvider>
        </OpenMediaProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
};
