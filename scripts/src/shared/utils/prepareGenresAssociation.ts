export const prepareGenresAssociation = (genres: string[], mediaId: number) =>
  genres.map((item) => ({ genreId: item.toLowerCase(), mediaId }));
