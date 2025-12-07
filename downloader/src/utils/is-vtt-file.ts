export function isVttFile(fileName: string) {
  return typeof fileName === 'string' && fileName.toLowerCase().endsWith('.vtt');
}
