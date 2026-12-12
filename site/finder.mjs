// Suggestions come from the repo's Jev-routed examples and authored comparisons.
// Search runs on the device. Visitors choose between the matches themselves.
const normalize = (text) =>
  text
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const ignore = new Set(
  'the a an this my your their our want i it make look looks feel feels give get me show need and would can you to so is of by with something footage video clip like shot on when for more less how do in into that some please or should help'.split(
    ' ',
  ),
);
const synonyms = {
  titles: 'title',
  headline: 'title',
  titlescreen: 'title',
  poppy: 'pop',
  dimensional: 'depth',
  deeper: 'depth',
  deep: 'depth',
  layered: 'layers',
  picture: 'photo',
  still: 'photo',
  image: 'photo',
  photograph: 'photo',
  foreground: 'front',
  push: 'zoom',
  closer: 'zoom',
  enlarge: 'zoom',
  blurry: 'blur',
  blurred: 'blur',
  defocus: 'blur',
  sharper: 'focus',
  jumps: 'jump',
  snappier: 'fast',
  faster: 'fast',
  quickly: 'fast',
  speedup: 'fast',
  bigger: 'large',
  larger: 'large',
  text: 'title',
  letters: 'letter',
  words: 'word',
  spinning: 'spin',
  rotate: 'spin',
  bouncy: 'bounce',
  bouncing: 'bounce',
  wobbling: 'wobble',
  shaky: 'wobble',
  shake: 'wobble',
  sound: 'audio',
  music: 'audio',
  contrasty: 'contrast',
  brighter: 'bright',
  darker: 'dark',
  warmer: 'warm',
  cooler: 'cool',
  colours: 'colors',
  colour: 'color',
  colors: 'color',
  transparent: 'inside',
  moving: 'move',
  movement: 'move',
  moves: 'move',
  reveal: 'appear',
  cuts: 'cut',
  transition: 'cut',
  seamlessly: 'seamless',
  hidden: 'hide',
  mask: 'mask',
  passes: 'pass',
  details: 'detail',
  fixed: 'lock',
  shimmers: 'shimmer',
  slides: 'slide',
  sliding: 'slide',
  fades: 'fade',
  fading: 'fade',
};
const tokens = (text) => [
  ...new Set(
    normalize(text)
      .split(' ')
      .filter((w) => w && !ignore.has(w))
      .map((w) => synonyms[w] || w),
  ),
];
const aliases = {
  'flat-pan-parallax': [
    'bring this still to life',
    'animate a picture',
    'add depth to a still',
    'move foreground faster than background',
    'animate photo in 3d',
  ],
  'title-motion': ['make text bounce', 'title spring into place', 'title overshoot then settle'],
  'camera-or-background': ['camera shake', 'background wobble', 'scene wobbly', 'camera keeps drifting'],
  'glide-or-punch': ['zoom on cursor', 'zoom in on the button', 'magnify a click'],
  'logo-or-lettering': [
    'package keeps changing',
    'package changes',
    'logo keeps moving',
    'label changes shape',
    'logo is drifting',
    'fix the text on the package',
  ],
  'anchor-or-catch': [
    'bottle floats',
    'object looks pasted on',
    'product floating',
    'product looks pasted in',
    'anchor the shadow',
  ],
  'hidden-cut': ['hide a transition', 'seamless cut between scenes', 'whip pan'],
  'caption-reveal': ['animate captions', 'type out the words', 'typewriter effect'],
  'music-level': ['lower music under dialogue', 'voice louder than music'],
  'split-edit': ['hear next scene before cut', 'sound before picture', 'carry dialogue over cut'],
  modulate: ['make a held note waver', 'make a note wobble'],
  'turn-or-swap': ['spin product', 'turn the bottle around', 'product colors'],
  'flicker-or-texture': ['texture flickers', 'image flickering'],
  'even-or-ramped': ['vary the speed', 'make it speed up'],
  'loop-or-reverse': ['seamless loop', 'play animation backwards'],
  'focus-pull-or-hold': [
    'background out of focus',
    'soften the background',
    'blur the background',
    'blurry background',
    'focus on subject',
    'change focus',
  ],
  'sweep-or-ramp': ['shiny streak of light', 'sweep across logo'],
  key: ['dramatic lighting', 'studio lighting'],
  closer: ['zoom in', 'camera closer', 'zoom in on the subject'],
  spring: ['bouncy motion', 'make the movement bounce'],
  'exploded-or-xray': [
    'explode product into pieces',
    'show parts separately',
    'exploded view of the product',
  ],
  'hero-or-macro': ['product high end', 'luxury product', 'product shot premium'],
  'cutout-or-clay': ['handmade look'],
  'draw-or-reveal': ['make my logo come in slowly', 'animate logo', 'draw logo on screen'],
  intensity: ['more vivid color', 'more colorful'],
  filter: ['muffled sound', 'remove bass'],
};
export function makeFinder(pairs, notes) {
  const exact = new Map();
  const options = pairs.map((pair) => {
    const phrases = [
      pair.example,
      pair.question,
      ...notes.filter((n) => n.id === pair.id).map((n) => n.note),
      ...(aliases[pair.id] || []),
    ].filter(Boolean);
    for (const phrase of phrases) exact.set(normalize(phrase), pair.id);
    const groups = [
      ...phrases,
      ...pair.options.map((v) => v.name),
      ...pair.options.map((v) => v.label || ''),
      pair.cue,
    ].map(tokens);
    return { pair, groups };
  });
  return (text) => {
    const raw = normalize(text),
      words = tokens(text);
    if (!words.length) return [];
    const results = [];
    for (const { pair, groups } of options) {
      const hit = exact.get(raw) === pair.id || pair.options.some((o) => normalize(o.name) === raw);
      let best = 0;
      for (const group of groups) {
        const overlap = words.filter((w) =>
          group.some((s) => s === w || (w.length >= 4 && s.startsWith(w))),
        ).length;
        if (overlap) best = Math.max(best, (2 * overlap) / (words.length + group.length));
      }
      if (hit || best >= 0.32) results.push({ pair, match: hit ? 2 : best });
    }
    return results.sort((a, b) => b.match - a.match).slice(0, 5);
  };
}
