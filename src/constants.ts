// Shared dimensions, palette and timeline constants for the recreation.
// All numbers were measured on the reference frames (720x1280, 60fps, 592 frames).

export const WIDTH = 720;
export const HEIGHT = 1280;
export const FPS = 60;
export const DURATION = 592; // frames -> 9.867s

export const COLORS = {
  ink: '#0a0a0a',
  pink: '#fc6977',
  band: '#e3e3e3',
  funnel: '#c9c9c9',
  line: '#a5a5a5',
  zigzag: '#3d3d3d',
  list: '#0d0d0d',
};

export type GlyphFit = {tx: number; sy?: number; sx?: number};

// ---- Intro (0 - 160) ----
export const INTRO = {
  titleFadeEnd: 26,
  titleBaseline: 700,
  titleSize: 172, // Inter Tight ExtraBold, fitted per glyph below
  // Per-glyph fit (translate x, horizontal & vertical scale) so the ink boxes
  // match the reference headline "b r [brain] i n s".
  glyphs: {
    b: {tx: 85.5, sx: 0.9247, sy: 1.056},
    r: {tx: 190.6, sx: 0.8601, sy: 0.9894},
    n: {tx: 454.3, sx: 0.857, sy: 0.9894},
    s: {tx: 541.3, sx: 0.886, sy: 0.9896},
  } as Record<string, GlyphFit>,
  iGlyph: {stemX: 417.5, stemW: 21.5, stemTop: 608, stemH: 92, dotCx: 428.5, dotCy: 583, dotRx: 12, dotRy: 10.4},
  // small gray brain sitting in the "bra__ins" hole (replaces "a")
  smallBrain: {left: 256, top: 601, width: 148, height: 114},
  ourText: {tx: 129.3, sx: 0.829},
  subBaseline: 745.5,
  subSize: 28,
  subWords: [
    {text: 'operates', x: 99.1, start: 43, end: 55},
    {text: 'in', x: 224.8, start: 59, end: 71},
    {text: 'two', x: 256, start: 70, end: 83},
    {text: 'distinct', x: 313.1, start: 83, end: 95},
  ],
  modes: {text: 'modes', x: 418.9, start: 98, end: 113, size: 62, baseline: 746},
  funnel: {topY: 716, topLeft: 332, topRight: 388, apexX: 362, apexY: 756},
  line: {x: 356, width: 7.5, top: 756},
  zig1: {top: 316, width: 80, height: 37, speed: 9.1, xAt54: 496},
  zig2: {
    top: 1060,
    width: 80,
    height: 37,
    startF: 36,
    startX: 704,
    stopF: 114,
    stopX: 620,
    holdEnd: 118,
    accel: 0.0342,
  },
  fadeOut: [136, 160] as [number, number],
  arcsFadeIn: [141, 164] as [number, number],
};

// ---- Mode scene (127 - 592) ----
export const MODE = {
  brainWorld: {left: 160, top: 462, width: 400, height: 331},
  rise: {base: 462, amp: 682, delay: 129, tau: 8.37},
  brainEnter: {opacity: [126, 134] as [number, number], blur: [126, 142] as [number, number], blurMax: 10},
  settle: [174, 188] as [number, number],
  settleDy: 13,
  // target transforms at the end of each zoom (ty values are compensated by
  // "-13 * s" because the settle offset is applied inside the zoomed world)
  zoom1: {range: [188, 212] as [number, number], s: 1.647, tx: -97.5, ty: -232.9 - 13 * 1.647},
  zoom2: {range: [339, 372] as [number, number], s: 1.713, tx: -461.1, ty: -561.4 - 13 * 1.713},
  arcs: {
    // measured band pixels fit 0.40 * bg + 128.6 -> semi-transparent #d6d6d6 at 60 %
    color: 'rgba(214,214,214,0.6)',
    // S-band = two circular arcs joined behind the brain at the crossing point.
    // Arc 1 (top): arc of circle A, radius ~1029, stroke ~113 (the band is
    // slightly wider in its upper part), from off-screen top-left to the crossing.
    a: {cx: -586, cy: 919, r: 1029.35, stroke: 113.2, startDeg: -72},
    // Arc 2 (bottom): arc of circle B, radius 844.1, stroke 101.4, from the
    // crossing down to below the bottom edge.
    b: {cx: 1248, cy: 616.1, r: 844.1, stroke: 101.4, endDeg: 119.6},
    crossing: {x: 404.18, y: 637.73},
    shift: -25,
  },
  dots: {
    // 14 columns x 42 rows grid (pitch 26 x 19), dot radius 1.7, fading in from the left
    col0: 373,
    colPitch: 26,
    cols: 14,
    row0: 247,
    rowPitch: 19,
    rows: 42,
    radius: 1.7,
    alpha: 0.305,
    rampStart: 288,
    stateB: {tx: -364, ty: -90}, // grid translated as the brain zooms a second time
  },
  listSize: 84.5,
  list1FadeOut: [338.5, 344] as [number, number],
  listsEndFade: {
    frames: [577, 579, 582, 585, 588, 591.5],
    opacity: [1, 0.95, 0.8, 0.55, 0.3, 0.1],
  },
};

export const LIST1 = {
  bulletX: 76,
  bulletR: 6,
  textX: 88,
  items: [
    {text: 'Fast', baseline: 301, start: 205, tx: 93.87, sx: 0.9554},
    {text: 'Automatic', baseline: 399, start: 224, tx: 93.8, sx: 0.9347},
    {text: 'Unconscious', baseline: 498, start: 290, tx: 95.62, sx: 0.9109},
  ],
};

export const LIST2 = {
  bulletX: 317.5,
  bulletR: 6,
  textX: 329,
  items: [
    {text: 'Slow', baseline: 869, start: 389, tx: 335.98, sx: 0.976},
    {text: 'Conscious', baseline: 969, start: 429, tx: 337.36, sx: 0.9096},
    // the reference clip spells it with a double "l" at the end ("Effortfull")
    {text: 'Effortfull', baseline: 1071.5, start: 481, tx: 335.75, sx: 0.9155},
  ],
};

export const LIST_LINE = {blurMax: 10, dur: 14};

export const HANDLE = {text: '@frameco', tx: 490.1, baseline: 282.8, sx: 0.891, sy: 1.036, size: 30};
