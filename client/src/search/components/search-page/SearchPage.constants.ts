export const searchPageSortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'year', label: 'Year' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'title', label: 'Title' },
] as const;

export const searchPageGenreOptions = [
  { value: 'action', label: 'Action' },
  { value: 'comedy', label: 'Comedy' },
  { value: 'drama', label: 'Drama' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'all', label: 'All Genres' },
] as const;

export const searchPageTypeOptions = [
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
    label: 'All Types',
  },
] as const;

export const searchPageOwnershipOptions = [
  {
    value: 'my-library',
    label: 'My Library',
  },
  {
    value: 'all',
    label: 'All Media',
  },
] as const;
