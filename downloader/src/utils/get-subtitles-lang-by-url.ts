import path from 'path';

export const getSubtitlesLangByUrl = (url: string) => {
  const fileName = path.basename(url).replace(path.extname(url), '');
  return fileName.replace(/[^a-zA-Z]/g, '');
};
