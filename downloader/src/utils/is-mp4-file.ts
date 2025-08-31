export function isMp4File(fileName: string) {
  return typeof fileName === 'string' && fileName.toLowerCase().endsWith('.mp4');
}
