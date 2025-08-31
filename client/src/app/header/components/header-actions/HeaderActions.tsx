import { AccountIcon } from '../../../../shared/ui/icons/AccountIcon';
import { SearchIcon } from '../../../../shared/ui/icons/SearchIcon';
import { IconButton } from '../../../../shared/ui/icon-button/IconButton';
import './HeaderActions.css';

export const HeaderActions = () => {
  return (
    <div className="header-actions">
      <IconButton href="/search">
        <SearchIcon />
      </IconButton>
      <IconButton>
        <AccountIcon />
      </IconButton>
    </div>
  );
};
