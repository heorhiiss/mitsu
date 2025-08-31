export const prepareSlug = (slug?: string) => {
  if (!slug) return null;
  const parts = slug.split("-");
  return parts.reverse().slice(1, parts.length).reverse().join("-");
};
