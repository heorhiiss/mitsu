import { HeaderActions } from './components/header-actions/HeaderActions';
import { Logo } from './components/logo/Logo';
import { MenuButton } from './components/menu-button/MenuButton';
import { Navbar } from './components/navbar/Navbar';
import './Header.css';

export const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <MenuButton />
        <Logo />
        <Navbar />
        <HeaderActions />
      </div>
    </header>
  );
};
