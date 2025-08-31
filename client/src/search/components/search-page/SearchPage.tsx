import { useState, type ChangeEvent } from 'react';
import './SearchPage.css';
import { useSearchMedia } from '../../queries/use-search-media/useSearchMedia';
import { MediaCard } from '../../../shared/components/media-card/MediaCard';
import { Button } from '../../../shared/ui/button/Button';
import Select from '../../../shared/ui/select/Select';
import { IconButton } from '../../../shared/ui/icon-button/IconButton';
import { CloseIcon } from '../../../shared/ui/icons/CloseIcon';
import SortAscendingIcon from '@/shared/ui/icons/SortAscendingIcon';

export const SearchPage = () => {
  const [value, setValue] = useState('');

  const { data } = useSearchMedia(value);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const [option, setOption] = useState('my-library');
  const [type, setType] = useState('anime');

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
            value={option}
            className="search-page__select"
            onChange={(value) => setOption(value.value)}
            size="small"
            options={[
              {
                value: 'my-library',
                label: 'My Library',
              },
              {
                value: 'all',
                label: 'All Media',
              },
            ]}
          />
          <Select
            value={type}
            className="search-page__select"
            onChange={(value) => setType(value.value)}
            size="small"
            options={[
              {
                value: 'anime',
                label: 'Anime',
              },
              {
                value: 'movies',
                label: 'Movies',
              },
              {
                value: 'series',
                label: 'Series',
              },
              {
                value: 'all',
                label: 'All Media',
              },
            ]}
          />
          <Select
            value="action"
            className="search-page__select"
            onChange={() => {}}
            size="small"
            options={[
              { value: 'action', label: 'Action' },
              { value: 'comedy', label: 'Comedy' },
              { value: 'drama', label: 'Drama' },
              { value: 'fantasy', label: 'Fantasy' },
              { value: 'all', label: 'All Genres' },
            ]}
          />
          <Select
            value="relevance"
            // className="search-page__select-sor"
            onChange={() => {}}
            renderSelectedLabel={(option) => `Sort: ${option.label}`}
            size="small"
            options={[
              { value: 'relevance', label: 'Relevance' },
              { value: 'year-desc', label: 'Year (Newest)' },
              { value: 'year-asc', label: 'Year (Oldest)' },
              { value: 'title-asc', label: 'Title (A-Z)' },
              { value: 'title-desc', label: 'Title (Z-A)' },
            ]}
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
            />
          ))}
        </ul>
      </div>
    </div>
  );
};
