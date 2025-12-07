export function isSrtFile(fileName: string) {
  return typeof fileName === 'string' && fileName.toLowerCase().endsWith('.srt');
}
