// =====================================================================
// MUSIQUES : vingt et un airs originaux composés pour Doudou Kastou, arrangés pour marimba, clarinette, pizzicati et tuba, calculés sur l'appareil
// =====================================================================
const TIMBRES = {
  marimba: { h: [1, .06, 0, .16], a: .004, d: .26, br: 13 }, pizz: { h: [1, .34, .13, .05], a: .004, d: .17, br: 11 }, boite: { h: [1, .04, .1], a: .004, d: .5, br: 6 }, ukulele: { h: [1, .42, .2, .08, .03], a: .003, d: .3, br: 8 },
  clar: { h: [1, .03, .2, .015, .05], a: .03, d: .5, s: .8, br: 0, vib: [.003, 4.8] }, flute: { h: [1, .14, .03], a: .045, d: .5, s: .85, br: 0, vib: [.004, 4.6] }, basson: { h: [.8, 1, .4, .16, .07], a: .022, d: .22, s: .45, br: 1.5 },
  tuba: { h: [1, .45, .14, .04], a: .018, d: .24, s: .15, br: 3 }, contre: { h: [1, .4, .12], a: .006, d: .32, br: 6 },
};
// b : mesures en doubles croches, t : transposition, v : partition (note:durée), a : accords par mesure (deux si « A/B »), f : ordre des parties, l : chanteurs à tour de rôle, w : accompagnement
const AIRS = {
  doudou: { bpm: 116, pas: 16, t: 0, sw: 0, f: 'AABA', r: 1, l: ["clar", "marimba", "ukulele"], w: 'polka',
    v: { A: 'C4:2 E4:2 A4:4 G4:8 E4:2 G4:2 C5:4 A4:4 G4:4 F4:2 A4:2 D5:4 C5:4 A4:4 B4:4 A4:2 B4:2 G4:4 -:4 C4:2 E4:2 A4:4 G4:8 E4:2 G4:2 C5:4 A4:4 C5:4 F4:4 A4:2 F4:2 D4:4 G4:4 E4:2 D4:2 C4:4 C4:2 -:6', B: 'A4:4 A4:2 G4:2 E4:4 C4:4 A4:4 A4:2 B4:2 C5:8 D5:4 D5:2 C5:2 A4:4 F4:4 B4:4 G4:4 D4:4 G4:4 A4:4 A4:2 G4:2 E4:4 C4:4 F4:4 G4:2 A4:2 C5:8 D5:4 B4:2 D5:2 C5:4 A4:4 G4:4 A4:2 B4:2 G4:4 -:4' },
    a: { A: 'C C F G C C/Am F/G C', B: 'Am Am Dm G Am F G/F G' } },
  canape: { bpm: 100, pas: 16, t: 3, sw: 0.3, f: 'ABAB', r: 1, l: ["marimba", "clar", "pizz"], w: 'polka',
    v: { A: 'G4:4 E4:2 G4:2 A4:2 G4:2 E4:4 -:2 C4:2 E4:2 G4:2 A4:6 G4:2 F4:4 D4:2 F4:2 A4:2 F4:2 D4:4 -:2 B3:2 D4:2 F4:2 G4:8 E4:4 G4:2 E4:2 C5:4 G4:4 A4:2 C5:2 A4:2 G4:2 E4:8 D4:2 D4:2 F4:2 A4:2 G4:4 B3:4 C4:6 -:2 G4:2 C4:2 -:4', B: 'C5:6 A4:2 F4:4 A4:4 G4:6 E4:2 C4:4 E4:4 F4:2 F4:2 A4:2 F4:2 D4:4 F4:4 E4:4 D4:2 E4:2 C4:8 C5:6 A4:2 F4:4 A4:4 G4:6 A4:2 G4:4 E4:4 D4:4 F#4:4 A4:4 D5:4 B4:4 A4:2 G4:2 D4:4 G4:4' },
    a: { A: 'C Am Dm G C Am Dm/G C', B: 'F C Dm Am F C D7 G' } },
  casseroles: { bpm: 150, pas: 12, t: 0, sw: 0, f: 'ABAB', r: 2, l: ["ukulele", "clar", "marimba"], w: 'gigue',
    v: { A: 'E4:2 A4:2 B4:2 C5:4 A4:2 B4:2 C5:2 B4:2 E4:6 E4:2 G#4:2 A4:2 B4:4 G#4:2 A4:2 B4:2 A4:2 E4:6 A4:2 C5:2 D5:2 E5:4 C5:2 D5:2 C5:2 A4:2 F4:6 E4:2 A4:2 C5:2 B4:4 G#4:2 A4:6 A4:2 -:4', B: 'C5:4 G4:2 E4:4 G4:2 C5:2 D5:2 C5:2 G4:6 B4:4 G4:2 D4:4 G4:2 B4:2 C5:2 D5:2 G4:6 A4:4 F4:2 C5:4 A4:2 G4:4 E4:2 C5:6 B4:2 A4:2 G#4:2 E4:4 G#4:2 A4:6 -:6' },
    a: { A: 'Am E E Am Am Dm Am/E Am', B: 'C C G G F C E Am' } },
  bulles: { bpm: 104, pas: 16, t: 3, sw: 0, f: 'ABAB', r: 1, l: ["marimba", "boite", "flute"], w: 'latin',
    v: { A: 'G4:3 E4:3 G4:2 C5:6 -:2 A4:3 F4:3 A4:2 C5:6 -:2 B4:3 G4:3 B4:2 D5:4 B4:4 C5:3 G4:3 E4:2 C4:6 -:2 G4:3 E4:3 G4:2 C5:4 E5:4 D5:3 C5:3 A4:2 F4:6 -:2 G4:3 B4:3 D5:2 B4:3 A4:3 G4:2 C5:6 G4:2 C5:4 -:4', B: 'E4:2 E4:2 -:2 E4:2 G4:4 E4:4 D4:2 D4:2 -:2 D4:2 F4:4 D4:4 B3:2 D4:2 -:2 G4:2 F4:4 D4:4 E4:4 G4:4 C4:6 -:2 A4:2 A4:2 -:2 A4:2 C5:4 A4:4 G4:2 G4:2 -:2 G4:2 C5:4 G4:4 F4:3 A4:3 D5:2 C5:3 A4:3 F4:2 G4:4 A4:2 B4:2 D5:4 -:4' },
    a: { A: 'C F G C C F G C', B: 'C Dm G C F C Dm G' } },
  doudous: { bpm: 132, pas: 12, t: 5, sw: 0, f: 'ABAB', r: 2, l: ["boite", "pizz", "flute"], w: 'valse',
    v: { A: 'E4:4 G4:4 C5:4 B4:6 A4:2 G4:4 A4:4 C5:4 F4:4 G4:8 E4:4 F4:4 A4:4 D5:4 C5:6 A4:2 E4:4 D4:4 G4:4 B4:4 C5:8 -:4', B: 'C5:2 B4:2 C5:4 A4:4 E4:4 A4:8 B4:2 A4:2 B4:4 G4:4 E4:4 G4:8 A4:2 G4:2 A4:4 F4:4 C4:4 E4:4 G4:4 F4:4 D4:4 A4:4 G4:8 -:4' },
    a: { A: 'C G F C Dm Am G C', B: 'Am Am Em Em F C Dm G' } },
  papillons: { bpm: 108, pas: 16, t: 2, sw: 0, f: 'ABAB', r: 1, l: ["flute", "ukulele", "clar"], w: 'polka',
    v: { A: 'C5:2 G4:2 E4:2 G4:2 A4:4 G4:4 F4:2 E4:2 D4:2 E4:2 F4:4 A4:4 G4:2 B4:2 D5:2 B4:2 G4:4 F4:4 E4:4 G4:4 C5:4 -:4 C5:2 G4:2 E4:2 G4:2 A4:4 G4:4 F4:2 A4:2 C5:2 A4:2 D5:4 C5:4 B4:2 A4:2 G4:2 A4:2 B4:4 D5:4 C5:6 G4:2 C5:4 -:4', B: 'E4:4 E4:4 F4:2 E4:2 D4:4 E4:4 G4:4 G4:8 A4:4 A4:4 C5:2 A4:2 F4:4 G4:4 E4:4 C4:8 D4:4 D4:4 F4:2 E4:2 D4:4 E4:4 A4:4 C5:8 D5:2 C5:2 A4:2 F#4:2 A4:4 D4:4 G4:8 B4:4 -:4' },
    a: { A: 'C Dm G7 C C F G C', B: 'C/G7 C F C Dm Am D7 G' } },
  caddie: { bpm: 112, pas: 16, t: 0, sw: 0, f: 'ABAB', r: 1, l: ["flute", "boite", "clar"], w: 'bossa',
    v: { A: 'E4:6 G4:2 B4:6 A4:2 G4:6 E4:2 C4:8 F4:6 A4:2 C5:6 A4:2 G4:6 F4:2 D4:8 E4:6 G4:2 C5:6 B4:2 A4:6 E4:2 C5:8 D5:4 A4:4 F4:4 A4:4 G4:6 D4:2 G4:4 -:4', B: 'A4:4 C5:4 A4:2 F4:6 G4:4 C5:4 G4:2 E4:6 F4:4 A4:4 F4:2 D4:6 E4:4 D4:4 C4:8 A4:4 C5:4 A4:2 F4:6 E4:4 G#4:4 B4:8 A4:4 F4:4 B4:4 D5:4 C5:8 G4:4 -:4' },
    a: { A: 'Em C F G C Am Dm G', B: 'F C Dm C F E Dm/G C' } },
  voisins: { bpm: 126, pas: 16, t: -1, sw: 0.3, f: 'ABAB', r: 1, l: ["clar", "pizz", "basson"], w: 'polka',
    v: { A: 'A4:4 E4:4 -:2 C5:2 A4:4 B4:2 C5:2 B4:2 A4:2 E4:8 F4:4 D4:4 -:2 A4:2 F4:4 E4:2 G#4:2 B4:2 G#4:2 E4:8 A4:4 E4:4 -:2 C5:2 A4:4 D5:2 C5:2 A4:2 F4:2 D4:8 E4:4 C5:4 B4:4 G#4:4 A4:4 -:2 A4:2 A4:4 -:4', B: 'C5:4 C5:2 A4:2 F4:4 A4:4 G4:4 G4:2 E4:2 C4:4 E4:4 D4:4 F4:2 A4:2 D5:4 A4:4 C5:4 A4:2 C5:2 E4:8 C5:4 C5:2 A4:2 F4:4 A4:4 G4:4 G4:2 A4:2 G4:4 E4:4 B4:4 B4:2 A4:2 F#4:4 B4:4 G#4:4 B4:4 E4:4 -:4' },
    a: { A: 'Am Am Dm E Am Dm Am/E Am', B: 'F C Dm Am F C B7 E' } },
  recre: { bpm: 138, pas: 16, t: 0, sw: 0, f: 'ABAB', r: 1, l: ["marimba", "clar", "ukulele"], w: 'polka',
    v: { A: 'C4:2 C4:2 E4:2 G4:2 E4:2 G4:2 C5:4 A4:2 A4:2 F4:2 A4:2 G4:4 E4:4 D4:2 D4:2 F4:2 A4:2 F4:2 A4:2 D5:4 B4:2 B4:2 G4:2 B4:2 D5:4 G4:4 C5:2 C5:2 G4:2 E4:2 G4:2 E4:2 C4:4 F4:2 F4:2 A4:2 C5:2 A4:2 C5:2 F4:4 G4:2 A4:2 B4:2 G4:2 D5:2 B4:2 G4:4 C5:4 G4:4 C4:4 -:4', B: 'E4:4 E4:4 G4:2 G4:2 E4:4 E4:4 E4:4 A4:2 A4:2 E4:4 F4:4 F4:4 A4:2 A4:2 F4:4 D4:4 G4:4 B4:8 E4:4 E4:4 G4:2 G4:2 E4:4 E4:4 E4:4 A4:2 A4:2 E4:4 D4:2 F4:2 A4:2 D5:2 C5:4 A4:4 B4:4 G4:4 D4:4 -:4' },
    a: { A: 'C F/C Dm G C F G C', B: 'C Am F G C Am Dm G' } },
  gardien: { bpm: 96, pas: 16, t: 3, sw: 0.2, f: 'ABAB', r: 1, l: ["pizz", "basson", "clar"], w: 'espion',
    v: { A: 'A3:2 -:2 C4:2 -:2 E4:2 D4:2 C4:4 -:4 E4:2 G4:2 E4:4 -:4 D4:2 -:2 F4:2 -:2 A4:2 G4:2 F4:4 -:4 E4:2 D4:2 B3:4 -:4 A3:2 -:2 C4:2 -:2 E4:2 D4:2 C4:4 -:4 A4:2 A4:2 C5:4 A4:4 F4:2 -:2 D4:2 -:2 E4:2 G#4:2 B4:4 A4:4 -:4 A3:4 -:4', B: 'C5:4 B4:2 A4:2 F4:8 -:4 F4:2 G4:2 A4:4 C5:4 B4:4 A4:2 G4:2 E4:8 -:4 E4:2 E4:2 G4:4 B4:4 A4:4 G4:2 F4:2 D4:8 -:4 D4:2 E4:2 F4:4 A4:4 G#4:4 B4:4 G#4:4 E4:4 -:4 E4:2 -:2 E4:4 -:4' },
    a: { A: 'Am Am Dm E Am Am Dm/E Am', B: 'F F Em Em Dm Dm E E' } },
  marmotte: { bpm: 120, pas: 16, t: 2, sw: 0, f: 'ABAB', r: 1, l: ["ukulele", "flute", "marimba"], w: 'polka',
    v: { A: 'G4:2 A4:2 G4:2 E4:2 C4:4 E4:4 G4:2 A4:2 G4:2 E4:2 G4:8 A4:2 C5:2 A4:2 F4:2 C4:4 F4:4 G4:4 E4:2 D4:2 C4:8 G4:2 A4:2 G4:2 E4:2 C4:4 E4:4 G4:2 A4:2 C5:2 A4:2 G4:4 E4:4 D4:2 E4:2 F#4:2 A4:2 D4:4 F#4:4 G4:6 F4:2 D4:4 -:4', B: 'C5:6 C5:2 C5:4 G4:4 A4:6 A4:2 A4:4 F4:4 G4:2 E4:2 G4:2 C5:2 G4:4 E4:4 D4:6 E4:2 D4:4 B3:4 C5:6 C5:2 C5:4 G4:4 A4:4 C5:4 A4:4 F4:4 E4:2 G4:2 E4:2 C4:2 D4:4 B3:4 C4:8 C4:4 -:4' },
    a: { A: 'C C F C C C D7 G', B: 'C F C G C F C/G C' } },
  serveur: { bpm: 164, pas: 12, t: 0, sw: 0, f: 'AB', r: 2, l: ["clar", "ukulele"], w: 'valse',
    v: { A: 'E4:4 A4:4 C5:4 C5:4 A4:8 F4:4 A4:4 D5:4 C5:4 A4:8 B4:4 G#4:4 E4:4 D5:4 B4:8 C5:4 B4:4 A4:4 E4:12 E4:4 A4:4 C5:4 E5:4 C5:8 D5:4 C5:4 A4:4 F4:12 E4:4 A4:4 C5:4 B4:4 G#4:4 B4:4 A4:12 A4:8 -:4', B: 'G4:4 C5:4 E5:4 D5:4 C5:8 G4:4 B4:4 D5:4 C5:4 B4:8 F4:4 A4:4 C5:4 B4:4 A4:8 G4:4 E4:4 G4:4 C5:12 A4:4 C5:4 E5:4 D5:4 C5:4 A4:4 F4:4 A4:4 D5:4 C5:4 A4:4 F4:4 E4:4 A4:4 C5:4 B4:4 G#4:4 E4:4 A4:12 A4:8 -:4' },
    a: { A: 'Am Am Dm F E E7 Am Am Am Am Dm Dm Am E Am Am', B: 'C C G G F F C C Am Dm Dm F Am E Am Am' } },
  mariage: { bpm: 112, pas: 16, t: 0, sw: 0, f: 'ABAB', r: 1, l: ["flute", "marimba", "clar"], w: 'polka',
    v: { A: 'E4:4 G4:4 C5:6 B4:2 A4:4 G4:4 E4:8 F4:4 A4:4 D5:6 C5:2 B4:4 A4:4 G4:8 E4:4 G4:4 C5:4 E5:4 D5:4 C5:4 A4:8 D4:4 F4:4 B4:4 G4:4 C5:12 -:4', B: 'A4:2 A4:2 C5:4 A4:4 F4:4 G4:2 G4:2 C5:4 G4:4 E4:4 F4:2 F4:2 A4:4 D5:4 A4:4 G4:2 G4:2 B4:4 D5:8 E5:4 C5:2 G4:2 C5:8 C5:4 A4:2 E4:2 A4:8 D4:2 F#4:2 A4:4 D5:4 A4:4 B4:4 D5:4 G4:4 -:4' },
    a: { A: 'C Am Dm G C F G C', B: 'F C Dm G C Am D7 G' } },
  vagues: { bpm: 106, pas: 16, t: 2, sw: 0, f: 'ABAB', r: 1, l: ['ukulele', 'flute', 'marimba'], w: 'latin',
    v: { A: 'E4:3 G4:3 A4:2 G4:4 E4:4 F4:3 A4:3 C5:2 A4:8 G4:3 F4:3 D4:2 B3:4 D4:4 E4:4 C4:4 G4:8 A4:3 G4:3 E4:2 A4:4 C5:4 D5:3 C5:3 A4:2 F4:8 G4:3 B4:3 D5:2 C5:2 B4:2 A4:2 G4:2 C5:6 G4:2 E4:4 -:4', B: 'C5:4 A4:2 F4:2 A4:4 C5:4 B4:4 G4:2 E4:2 G4:8 A4:4 F4:2 D4:2 F4:4 A4:4 G4:12 -:4 F4:2 A4:2 C5:4 -:2 A4:2 F4:4 E4:2 G4:2 C5:4 -:2 G4:2 E4:4 D4:4 F#4:4 A4:4 C5:4 B4:4 G4:4 D4:4 -:4' },
    a: { A: 'C F G C Am Dm G C', B: 'F Em Dm G F C D7 G' } },
  tracteur: { bpm: 122, pas: 16, t: 0, sw: .25, f: 'ABAB', r: 1, l: ['clar', 'ukulele', 'basson'], w: 'polka',
    v: { A: 'G4:2 G4:2 E4:2 G4:2 C5:4 G4:4 F4:2 F4:2 D4:2 F4:2 B4:4 G4:4 E4:2 F4:2 G4:2 A4:2 G4:4 E4:4 D4:4 G4:4 E4:8 F4:2 A4:2 C5:2 A4:2 F4:4 A4:4 G4:2 E4:2 C4:2 E4:2 G4:8 A4:2 B4:2 C5:2 A4:2 B4:2 G4:2 D4:4 C4:4 E4:4 C4:4 -:4', B: 'A4:4 E4:4 A4:2 B4:2 C5:4 B4:4 G4:4 E4:8 F4:2 E4:2 F4:2 A4:2 C5:4 A4:4 G4:4 E4:4 G4:8 A4:4 C5:4 E5:4 C5:4 D5:2 C5:2 A4:2 F4:2 D4:8 F#4:2 A4:2 D5:4 C5:2 A4:2 F#4:4 G4:4 B4:4 G4:4 -:4' },
    a: { A: 'C G C G/C F C F/G C', B: 'Am Em F C Am Dm D7 G' } },
  chapiteau: { bpm: 144, pas: 16, t: -2, sw: 0, f: 'ABAB', r: 1, l: ['clar', 'marimba', 'basson'], w: 'polka',
    v: { A: 'C5:2 B4:2 C5:2 A4:2 G4:4 E4:4 F4:2 E4:2 F4:2 A4:2 D4:8 B4:2 A4:2 B4:2 G4:2 D4:4 F4:4 E4:2 G4:2 C5:2 G4:2 E4:8 A4:2 G#4:2 A4:2 C5:2 E5:4 C5:4 D5:2 C#5:2 D5:2 A4:2 F4:8 G4:2 F#4:2 G4:2 B4:2 D5:4 B4:4 C5:4 G4:2 G4:2 C5:4 -:4', B: 'E4:4 A4:4 A4:2 B4:2 C5:4 B4:4 E4:4 G#4:8 A4:4 C5:4 C5:2 B4:2 A4:4 F4:4 D4:4 A4:8 G4:4 C5:4 C5:2 D5:2 E5:4 D5:4 B4:4 G4:8 F#4:2 A4:2 D5:2 A4:2 F#4:4 A4:4 G4:4 B4:4 D5:4 -:4' },
    a: { A: 'C Dm G C Am Dm G C', B: 'Am E Am Dm C G D7 G' } },
  flocons: { bpm: 126, pas: 12, t: 3, sw: 0, f: 'ABAB', r: 2, l: ['boite', 'flute', 'marimba'], w: 'valse',
    v: { A: 'G4:4 E4:2 G4:2 C5:4 A4:8 F4:4 D4:4 F4:2 A4:2 B4:4 C5:8 G4:4 E4:4 A4:2 G4:2 E4:4 F4:4 A4:4 D5:4 B4:4 G4:4 F4:4 E4:8 -:4', B: 'C5:4 A4:4 F4:4 B4:4 G4:4 E4:4 A4:4 F4:4 D4:4 G4:8 E4:4 F4:2 G4:2 A4:4 C5:4 E4:2 G4:2 C5:4 E5:4 D5:4 C5:4 A4:4 B4:8 -:4' },
    a: { A: 'C F G C Am Dm G C', B: 'F Em Dm C F C D7 G' } },
  donjon: { bpm: 108, pas: 16, t: 0, sw: 0, f: 'ABAB', r: 1, l: ['basson', 'flute', 'pizz'], w: 'polka',
    v: { A: 'A4:4 A4:2 B4:2 C5:4 A4:4 G4:4 B4:2 G4:2 E4:8 F4:4 F4:2 G4:2 A4:4 F4:4 E4:4 G#4:4 B4:8 C5:4 B4:2 A4:2 E4:4 A4:4 D5:4 C5:2 A4:2 F4:8 E4:2 F4:2 E4:2 D4:2 E4:4 G#4:4 A4:8 A4:4 -:4', B: 'C5:4 G4:4 E4:4 G4:4 D5:4 B4:4 G4:8 A4:2 B4:2 C5:4 A4:4 F4:4 G4:4 E4:4 C4:8 F4:4 A4:4 C5:4 A4:4 E4:4 A4:4 C5:8 B4:4 A4:2 B4:2 G#4:4 E4:4 B4:4 G#4:4 E4:4 -:4' },
    a: { A: 'Am Em Dm E Am Dm E Am', B: 'C G F C F Am E E' } },
  escale: { bpm: 114, pas: 16, t: -1, sw: 0, f: 'ABAB', r: 1, l: ['flute', 'pizz', 'clar'], w: 'bossa',
    v: { A: 'G4:6 A4:2 G4:4 E4:4 C5:6 B4:2 A4:8 F4:6 G4:2 A4:4 D4:4 G4:12 -:4 E4:6 G4:2 C5:4 E5:4 D5:6 C5:2 A4:8 B4:4 A4:4 G4:4 D4:4 E4:6 D4:2 C4:4 -:4', B: 'A4:6 C5:2 A4:4 F4:4 G4:6 C5:2 G4:4 E4:4 F4:6 A4:2 F4:4 D4:4 E4:4 G4:4 E4:8 C5:6 A4:2 F4:4 A4:4 B4:6 G4:2 E4:8 A4:4 C5:4 D5:4 A4:4 B4:6 A4:2 G4:4 -:4' },
    a: { A: 'C Am Dm G C Dm G C', B: 'F C Dm C F Em D7 G' } },
  manege: { bpm: 168, pas: 12, t: 1, sw: 0, f: 'AABB', r: 1, l: ['marimba', 'boite', 'clar'], w: 'valse',
    v: { A: 'C5:4 G4:4 E4:4 F4:4 A4:4 C5:4 B4:4 A4:4 G4:4 E4:12 A4:4 E4:4 C4:4 D4:4 F4:4 A4:4 G4:4 F4:4 D4:4 C4:12 C5:4 G4:4 E4:4 F4:4 A4:4 D5:4 E5:4 C5:4 A4:4 F#4:12 G4:4 A4:4 B4:4 D5:4 B4:4 G4:4 C5:12 C5:8 -:4', B: 'A4:4 C5:4 A4:4 F4:12 G4:4 C5:4 G4:4 E4:12 F4:4 A4:4 F4:4 D4:12 E4:4 G4:4 E4:4 C4:12 F4:4 A4:4 C5:4 E5:4 C5:4 G4:4 D5:4 A4:4 F4:4 E4:12 D4:4 F#4:4 A4:4 C5:4 A4:4 F#4:4 G4:12 G4:8 -:4' },
    a: { A: 'C F G C Am Dm G C C F Am D7 G G C C', B: 'F F C C Dm Dm C C F C Dm C D7 D7 G G' } },
  apesanteur: { bpm: 92, pas: 16, t: 4, sw: 0, f: 'ABAB', r: 1, l: ['flute', 'boite', 'marimba'], w: 'berceuse',
    v: { A: 'C4:4 G4:4 E4:8 D4:4 A4:4 F4:8 E4:4 B4:4 G4:8 A4:6 G4:2 F4:8 G4:4 C5:4 E5:8 D5:4 A4:4 F4:8 G4:4 A4:2 B4:2 D5:8 C5:12 -:4', B: 'A4:4 E4:4 C5:8 B4:4 G4:4 E4:8 F4:4 A4:4 C5:4 A4:4 G4:12 -:4 A4:4 C5:4 E5:4 C5:4 D5:6 A4:2 F4:8 F#4:4 A4:4 C5:8 B4:4 A4:4 G4:4 -:4' },
    a: { A: 'C Dm Em F C Dm G C', B: 'Am Em F C Am Dm D7 G' } },
};
const SR = 24000, SINUS = Float32Array.from({ length: 4097 }, (_, i) => Math.sin(i / 4096 * Math.PI * 2));
const HAUTEUR = (s) => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return 12 * (+m[3] + 1) + [9, 11, 0, 2, 4, 5, 7][m[1].charCodeAt(0) - 65] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const TRIADE = (s) => { const m = /^([A-G][#b]?)(m?)(7?)$/.exec(s), r = HAUTEUR(m[1] + '4') % 12; return [r, r + (m[2] ? 3 : 4), r + 7, ...(m[3] ? [r + 10] : [])].map((x) => x % 12); };
// Une note : harmoniques douces, attaque arrondie, léger vibrato
function note1(nom, midi, dur) {
  const V = TIMBRES[nom], f = 440 * 2 ** ((midi - 69) / 12), rel = .07, lib = V.s ? dur : Math.max(dur, Math.min(V.d * 4, 1.1)), n = Math.floor((lib + rel) * SR), o = new Float32Array(n), sm = V.h.reduce((a, b) => a + b, 0), clair = Math.min(1, 2 ** ((67 - midi) / 14));   // plus c'est aigu, plus le son est rond
  V.h.forEach((amp, k) => { const fr = f * (k + 1); if (!amp || fr > 5200) return; const inc = fr / SR * 4096, fond = Math.exp(-V.br * k / SR); let p = 0, a = amp / sm * (k ? clair : 1); for (let i = 0; i < n; i++) { o[i] += SINUS[p | 0] * a; a *= fond; p += V.vib ? inc * (1 + V.vib[0] * SINUS[(i / SR * V.vib[1] * 4096 | 0) & 4095] * Math.min(1, i / SR * 3)) : inc; if (p >= 4096) p -= 4096; } });
  const kd = Math.exp(-1 / (V.d * SR)), S1 = V.s || 0, fort = Math.min(1.1, 2 ** ((66 - midi) / 30)); let e = 1; for (let i = 0; i < n; i++) { const t = i / SR; e *= kd; let x = Math.min(1, t / V.a) * (S1 + (1 - S1) * e) * fort; if (t > lib) x *= Math.max(0, 1 - (t - lib) / rel); o[i] *= x; }
  return o;
}
// Percussions feutrées : grosse caisse, balai, maracas, bloc de bois
function coup1(q) {
  const D = [.2, .12, .06, .07][q], n = Math.floor(D * SR), o = new Float32Array(n); let g = 777 + q, b = 0, c = 0, p = 0; for (let i = 0; i < n; i++) { const t = i / SR; g = (g * 1103515245 + 12345) & 0x7fffffff; const r = g / 0x3fffffff - 1; b += (r - b) * .35; c += (b - c) * .12; const souffle = b - c;
    if (q === 0) { p += (48 + 60 * Math.exp(-t * 40)) / SR; o[i] = Math.sin(p * 6.2832) * Math.exp(-t * 18); } else if (q === 1) o[i] = souffle * .7 * Math.exp(-t * 34); else if (q === 2) o[i] = souffle * .45 * Math.min(1, t * 90) * Math.exp(-t * 70); else o[i] = Math.sin(t * 5000) * .5 * Math.exp(-t * 75); o[i] *= Math.min(1, i / 30, (n - i) / 200); }
  return o;
}
// Accompagnements : b basse (1 fondamentale, 5 quinte), c accord, p percussions
const RYTHMES = {
  polka: { 16: { b: '1...5...1...5...', c: '..x...x...x...x.', p: ['x.......x.......', '....x.......x...', '..x...x...x...x.', ''] } }, valse: { 12: { b: '1...........', c: '....x...x...', p: ['x...........', '', '....x...x...', ''] } },
  gigue: { 12: { b: '1.....5.....', c: '..x.x...x.x.', p: ['x.....x.....', '', '..x.x...x.x.', '......x.....'] } }, bossa: { 16: { b: '1.....5.5.....1.', c: '..x...x...x.....', p: ['x.......x.......', '', 'x.x.x.x.x.x.x.x.', 'x.....x.....x...'] } },
  latin: { 16: { b: '1.....5.1...5...', c: '....x.....x.x...', p: ['x.......x.......', '....x.......x...', 'x.x.x.x.x.x.x.x.', '......x.......x.'] } }, berceuse: { 16: { b: '1.......1.......', c: '....x.......x...', p: ['', '', '....x.......x...', 'x.......x.......'] } },
  espion: { 16: { b: '1...5...1...5...', c: '..x...x...x...x.', p: ['x.......x.......', '....x.......x...', '..x...x...x...x.', ''] } },
};
function* compose(nom) {
  const M = AIRS[nom], P = M.pas, pas = 60 / M.bpm / 4, W = RYTHMES[M.w][P], ordre = Array.from({ length: M.r || 1 }, () => M.f).join(''), parties = {}, file = [], journal = [], notes = {}, coups = {};
  for (const k in M.v) { let t = 0; parties[k] = { n: M.v[k].split(' ').map((x) => { const [a, d] = x.split(':'), r = { m: a === '-' ? 0 : HAUTEUR(a) + M.t, t, d: +d }; t += +d; return r; }), a: M.a[k].split(' ').map((x) => x.split('/').map((y) => TRIADE(y).map((z) => (z + M.t + 24) % 12))) }; parties[k].l = parties[k].a.length * P; if (t !== parties[k].l) throw new Error(nom + k + ' : ' + t + ' / ' + parties[k].l); }
  const total = [...ordre].reduce((s, k) => s + parties[k].l, 0), L = Math.round(total * pas * SR), mel = new Float32Array(L), bat = new Float32Array(L);
  const bal = (t) => { const f = t % 4, s = M.sw || 0; return t - f + (f < 2 ? f * (1 + s) : 2 * (1 + s) + (f - 2) * (1 - s)); };   // balancement
  const pose = (b, s, t, v) => { let i = Math.round(t * SR) % L; for (let j = 0; j < s.length; j++) { b[i] += s[j] * v; if (++i >= L) i = 0; } }, joue = (ins, m, t, d, v, voix) => { file.push([ins, m, Math.round(d * 100) / 100, t, v]); journal.push([voix, m, t, d]); };
  let t0 = 0; [...ordre].forEach((k, rang) => {
    const X = parties[k], chant = M.l[rang % M.l.length], seconde = M.l[(rang + 1) % M.l.length], acc = (t) => { const a = X.a[Math.floor(t / P)]; return a[a.length > 1 && t % P >= P / 2 ? 1 : 0]; };
    for (const { m, t, d } of X.n) { if (!m) continue; const s = d * pas; joue(chant, m, bal(t0 + t) * pas, s * (d > 2 ? .9 : .8), TIMBRES[chant].s ? .42 : .6, 'chant');
      if (rang % 2 && d >= 2) { const A = acc(t); let q = m - 3; while (!A.includes(((q % 12) + 12) % 12)) q--; joue(seconde, q, bal(t0 + t) * pas, s * .8, TIMBRES[seconde].s ? .13 : .2, 'seconde'); } }   // la seconde voix prend toujours une note de l'accord
    for (let r = 0; r < X.a.length; r++) for (let i = 0; i < P; i++) { const t = r * P + i, A = acc(t), T = bal(t0 + t) * pas; if (W.b[i] !== '.') { let q = W.b[i] === '5' ? A[2] : A[0]; q += 36; if (q < 38) q += 12; joue(M.w === 'bossa' || M.w === 'latin' ? 'contre' : 'tuba', q, T, pas * 2.6, .5, 'basse'); } if (W.c[i] === 'x') for (const z of A.slice(0, 3)) { let q = z + 48; while (q < 53) q += 12; joue(M.w === 'latin' ? 'ukulele' : 'pizz', q, T, pas * 1.2, .15, 'accord'); }
      W.p.forEach((s, q) => { if (s[i] === 'x') file.push([q, 0, 0, T, [.75, .5, .5, .3][q]]); }); }
    t0 += X.l;
  });
  for (const [q, mi, d, t, v] of file) { if (typeof q === 'number') pose(bat, coups[q] ||= coup1(q), t, v); else pose(mel, notes[q + mi + '/' + d] ||= note1(q, mi, d), t, v); yield 0; }
  // Un peu de salle autour des instruments, puis volume égal d'un air à l'autre
  const ec = [[1259, .3], [1723, .26], [2311, .2]].map(([n, g]) => ({ b: new Float32Array(n), n, g, i: 0, y: 0 })); let e = 0; for (let i = 0; i < L; i++) { const x = mel[i]; let r = 0; for (const c of ec) { const z = c.b[c.i]; c.y += (z - c.y) * .35; c.b[c.i] = x + c.y * .55; if (++c.i >= c.n) c.i = 0; r += z * c.g; } mel[i] = x + r * .3; e += mel[i] * mel[i]; if (i % 60000 === 0) yield 0; }
  const z = .1 / Math.sqrt(e / L); for (let i = 0; i < L; i++) mel[i] *= z; yield 0; e = 0; for (let i = 0; i < L; i++) e += bat[i] * bat[i]; const y = .035 / Math.sqrt(e / L || 1); for (let i = 0; i < L; i++) bat[i] *= y;
  return { nom, mel, bat, journal };
}
// Le calcul se fait à côté du jeu (tâche de fond), ou à défaut par toutes petites tranches entre deux images
const MU = {
  on: true, airs: {}, enCours: null, joue: null, voulu: '', g: null, ouvrier: undefined,
  LIEUX: ['canape', 'casseroles', 'bulles', 'doudous', 'papillons', 'caddie', 'voisins', 'recre', 'gardien', 'marmotte', 'serveur', 'mariage', 'vagues', 'tracteur', 'chapiteau', 'flocons', 'donjon', 'escale', 'manege', 'apesanteur'],
  pour(n) { const l = NIVEAUX[n].lieu, j = n % 5; if (l > 19) return this.LIEUX[[[8, 14, 5], [12, 16, 18], [15, 3, 11], [19, 7, 2], [16, 9, 8], [11, 0, 14], [17, 7, 1], [4, 9, 13], [1, 18, 5], [15, 2, 12], [16, 8, 19], [6, 14, 18], [5, 13, 7], [9, 4, 17], [11, 8, 16], [2, 19, 0], [10, 12, 6], [13, 18, 1], [14, 10, 17], [12, 5, 19], [3, 1, 11], [19, 0, 3]][(l - 20) % 22][j % 3]]; return this.LIEUX[!(j % 2) ? l : l < 12 ? (l + 4 + j) % 12 : 12 + (l - 10 + j) % 8]; },   // jamais deux fois de suite le même air
  prepare(nom) {
    if (this.airs[nom] || this.enCours) return; this.enCours = nom; const fini = (r) => { if (this.airs[nom]) return; this.airs[nom] = r; this.enCours = null; };
    const tranches = () => { this.ouvrier = null; const g = compose(nom), suite = () => { const t = performance.now(); let r; const presse = !this.joue; do r = g.next(); while (!r.done && performance.now() - t < (presse ? 11 : 4)); if (presse) { FL.t.length = 0; FL.saut = 10; } if (r.done) { fini(r.value); this.tic(); } else setTimeout(suite, presse ? 2 : 28); }; suite(); };
    if (this.ouvrier === null) return tranches();
    try {
      if (!this.ouvrier) { const src = `const AIRS=${JSON.stringify(AIRS)},TIMBRES=${JSON.stringify(TIMBRES)},RYTHMES=${JSON.stringify(RYTHMES)},SR=${SR},HAUTEUR=${HAUTEUR},TRIADE=${TRIADE},SINUS=Float32Array.from({length:4097},(_,i)=>Math.sin(i/4096*Math.PI*2));${note1};${coup1};${compose};onmessage=(e)=>{const g=compose(e.data);let r;do r=g.next();while(!r.done);const{nom,mel,bat}=r.value;postMessage({nom,mel,bat},[mel.buffer,bat.buffer])}`; const u = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); this.ouvrier = new Worker(u); }
      const w = this.ouvrier, garde1 = setTimeout(() => { w.terminate(); if (this.enCours === nom) tranches(); }, this.joue ? 9000 : 2500); w.onmessage = (e) => { clearTimeout(garde1); fini(e.data); this.tic(); }; w.onerror = (e) => { e.preventDefault(); clearTimeout(garde1); w.terminate(); if (this.enCours === nom) tranches(); }; w.postMessage(nom);
    } catch (e) { tranches(); }
  },
  arrete() { const j = this.joue; if (!j) return; this.joue = null; const c = AU.cm, t = c.currentTime; j.g.gain.cancelScheduledValues(t); j.g.gain.setValueAtTime(j.g.gain.value, t); j.g.gain.setTargetAtTime(0, t, .15); for (const s of j.s) s.stop(t + .9); },
  lance(nom) {
    const a = this.airs[nom], c = AU.cm; this.arrete(); const g = c.createGain(), gb = c.createGain(), t = c.currentTime + .02; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .12); g.connect(this.g); gb.gain.value = .35; gb.connect(g);
    const s = [[a.mel, g], [a.bat, gb]].map(([d, vers]) => { const b = c.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); const x = c.createBufferSource(); x.buffer = b; x.loop = true; x.connect(vers); x.start(t); return x; }); this.joue = { nom, g, gb, s, tir: 0 };
    for (const n of Object.keys(this.airs)) if (n !== nom && n !== 'doudou' && n !== this.apres) delete this.airs[n];   // on ne garde que ce qui sert
  },
  tic() {
    const chez = chezNous(); this.voulu = chez ? 'doudou' : this.pour(num); this.apres = this.pour(chez ? num : Math.min(num + 1, NIVEAUX.length - 1));
    if (!this.on || AU.coupe) { if (this.joue) this.arrete(); return; } if (!this.airs[this.voulu]) this.prepare(this.voulu); else if (!this.airs[this.apres]) this.prepare(this.apres);
    const c = AU.cm; if (!c || c.state !== 'running') return; if (!this.g) { this.g = c.createGain(); this.g.connect(AU.mm); }
    if ((!this.joue || this.joue.nom !== this.voulu) && this.airs[this.voulu]) this.lance(this.voulu); const j = this.joue; if (!j) return;
    // Pendant la course la batterie monte dans les menus et au ralenti, l'air se fait plus discret (jamais de changement de vitesse : il se désaccorderait)
    const tir = !chez && S.phase === 'tir', t = c.currentTime, lent = tir && enScene(), etat = chez ? 1 : lent ? 4 : tir ? 2 : S.phase === 'fin' || !$('niveaux').hidden ? 3 : 0; if (etat === j.etat) return; j.etat = etat;
    this.g.gain.setTargetAtTime([.5, .62, .62, .3, .4][etat], t, .15); j.gb.gain.setTargetAtTime([.45, 1, 1.25, .4, .3][etat], t, .08);
  } };
setInterval(() => MU.tic(), 60);
document.addEventListener('visibilitychange', () => { document.hidden ? AU.dort() : AU.reveille(); });
// Les navigateurs n'autorisent le son qu'après un geste terminé : on guette tous les gestes, et on relance s'il s'est coupé
for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => { if (!AU.ctx || AU.ctx.state !== 'running' || AU.cm.state !== 'running') { AU.init(); if (AU.cm) AU.cm.onstatechange = () => MU.tic(); } }, { capture: true, passive: true });
addEventListener('focus', () => { if (AU.ctx) AU.init(); }); addEventListener('pageshow', () => { if (AU.ctx) AU.init(); });
