import {continueRender, delayRender, staticFile} from 'remotion';

let started = false;

/**
 * Loads the two local variable fonts (woff2, bundled in public/fonts) through
 * the FontFace API so rendering never depends on the network or the OS fonts.
 */
export const loadFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading local fonts');
  const fonts: Array<[string, string, FontFaceDescriptors]> = [
    ['Inter Tight', 'fonts/InterTight-latin.woff2', {weight: '100 900', style: 'normal'}],
    ['Playfair Display', 'fonts/PlayfairDisplay-Italic-latin.woff2', {weight: '400 900', style: 'italic'}],
  ];
  Promise.all(
    fonts.map(async ([family, file, desc]) => {
      const face = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, desc);
      await face.load();
      (document.fonts as unknown as Set<FontFace>).add(face);
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error('Font loading failed', err);
      continueRender(handle);
    });
};