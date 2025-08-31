import { LogoIcon } from '../../../../shared/ui/icons/LogoIcon';
import './Logo.css';

export const Logo = () => {
  return (
    <div className="logo">
      <span className="logo-icon">
        <LogoIcon />
      </span>
      <span className="logo-text">Mitsu</span>
    </div>
  );
};
