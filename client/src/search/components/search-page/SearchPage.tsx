import { useState, type ChangeEvent } from 'react';
import './SearchPage.css';
import { useSearchMediaQuery } from '../../queries/use-search-media-query/useSearchMediaQuery';
import { MediaCard } from '../../../shared/components/media-card/MediaCard';
import { Button } from '../../../shared/ui/button/Button';
import Select from '../../../shared/ui/select/Select';
import { IconButton } from '../../../shared/ui/icon-button/IconButton';
import { CloseIcon } from '../../../shared/ui/icons/CloseIcon';
import SortAscendingIcon from '@/shared/ui/icons/SortAscendingIcon';
import { useSelectValue } from '@/shared/hooks/useSelectValue';
import {
  searchPageGenreOptions,
  searchPageOwnershipOptions,
  searchPageSortOptions,
  searchPageTypeOptions,
} from './SearchPage.constants';

export const SearchPage = () => {
  const [value, setValue] = useState('');

  const { data } = useSearchMediaQuery(value);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const [ownershipValue, setOwnershipValue] = useState('my-library');
  const [typeValue, setTypeValue] = useState('anime');
  const [genreValue, setGenreValue] = useState('action');
  const [sortValue, setSortValue] = useState('relevance');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="search-page__input-container">
          <input
            type="text"
            className="search-page__input"
            placeholder="Naruto Shippuden..."
            onChange={handleChange}
            autoFocus
          />
          <Button>Search</Button>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="search-page__filters-container">
          <Select
            value={ownershipValue}
            className="search-page__select"
            onChange={setOwnershipValue}
            size="small"
            options={searchPageOwnershipOptions}
          />
          <Select
            value={typeValue}
            className="search-page__select"
            onChange={setTypeValue}
            size="small"
            options={searchPageTypeOptions}
          />
          <Select
            value={genreValue}
            className="search-page__select"
            onChange={setGenreValue}
            size="small"
            options={searchPageGenreOptions}
          />
          <Select
            value={sortValue}
            className="search-page__select"
            onChange={setSortValue}
            renderSelectedLabel={(option) => `Sort: ${option.label}`}
            size="small"
            options={searchPageSortOptions}
          />

          <IconButton shape="square" theme="dark" size="small">
            <SortAscendingIcon />
          </IconButton>
          <IconButton shape="square" theme="dark" size="small">
            <CloseIcon />
          </IconButton>
        </div>
      </div>
      <div className="media-container">
        {data && <h3 className="media-container__title">Results for "{value}"</h3>}
        <ul className="media-container__content">
          {data?.map((item) => (
            <MediaCard
              key={item.id}
              title={item.title}
              year={item.year}
              coverImage={item.largePoster}
              id={item.id}
              loadingPercentage={item.loadingPercentage}
              isLoaded={item.isLoaded}
              source={item.type === 'ANIME' ? 'ANIWATCH' : 'YTS'}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};
