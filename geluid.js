// Korte geluidjes, gemaakt door de browser zelf. Standaard uit. Er zijn geen geluidsbestanden.
const GELUID = {
  // Per geluid: [toonhoogte, begin in seconden, duur in seconden]
  tonen: {
    goed: [[660, 0, .12], [880, .1, .18]],
    fout: [[330, 0, .14], [262, .12, .2]],
    klaar: [[523, 0, .14], [659, .12, .14], [784, .24, .14], [1047, .36, .32]]
  },
  speel(naam) {
    if (!V.data.geluid) return;
    try {
      const a = GELUID.speler ??= new (window.AudioContext || window.webkitAudioContext)();
      if (a.state !== 'running') a.resume();
      for (const [hoogte, begin, duur] of GELUID.tonen[naam]) {
        const toon = a.createOscillator(), sterkte = a.createGain(), t = a.currentTime + .02 + begin;
        toon.type = 'triangle'; toon.frequency.value = hoogte;
        sterkte.gain.setValueAtTime(0, t);
        sterkte.gain.linearRampToValueAtTime(.16, t + .015);
        sterkte.gain.exponentialRampToValueAtTime(.001, t + duur);
        toon.connect(sterkte).connect(a.destination);
        toon.start(t); toon.stop(t + duur + .02);
      }
    } catch {} // Zonder geluid werkt de app gewoon door.
  }
};
