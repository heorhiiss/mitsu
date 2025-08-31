import { MenuIcon } from '../../../../shared/ui/icons/MenuIcon';
import { IconButton } from '../../../../shared/ui/icon-button/IconButton';
import './MenuButton.css';

export const MenuButton = () => {
  return (
    <div className="menu-button">
      <IconButton>
        <MenuIcon />
      </IconButton>
    </div>
  );
};
