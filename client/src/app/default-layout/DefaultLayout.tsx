import type { FC, PropsWithChildren } from 'react';
import './DefaultLayout.css';

export const DefaultLayout: FC<PropsWithChildren> = ({ children }) => {
  return <main className="default-layout">{children}</main>;
};
