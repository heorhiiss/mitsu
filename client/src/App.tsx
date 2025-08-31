import { PersistentPlayer } from './app/persistent-player/PersistentPlayer';
import { Providers } from './app/providers/Providers';
import { Router } from './app/router/Router';
import { DefaultLayout } from './app/default-layout/DefaultLayout';
import { Header } from '@/app/header/Header';
import '@/shared/styles/reset.css';

function App() {
  return (
    <Providers>
      <PersistentPlayer />
      <Header />
      <DefaultLayout>
        <Router />
      </DefaultLayout>
    </Providers>
  );
}

export default App;
