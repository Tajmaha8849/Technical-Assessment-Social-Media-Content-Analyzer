declare module 'text-readability' {
  interface Textstat {
    fleschReadingEase(text: string): number;
  }

  const textstat: Textstat;
  export default textstat;
}
