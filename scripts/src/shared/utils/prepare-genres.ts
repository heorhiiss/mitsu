export const prepareGenres = (genres: string[]) => {
  return genres.map((item) => ({ name: item, id: item.toLowerCase() }));
};
