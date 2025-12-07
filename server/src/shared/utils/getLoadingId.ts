export const getLoadingId = (media, episode, provider) => {
  const progress = `${media}:${episode}:${provider}`;

  return progress;
};
