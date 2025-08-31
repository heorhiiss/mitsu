export const prepareTitles = (titles: Record<string, string>, mediaId: number) => {
  const res = Object.keys(titles)
    .filter((item) => item !== "userPreferred")
    .map((key) => ({ language: key, title: titles[key], mediaId }));

  return res;
};
