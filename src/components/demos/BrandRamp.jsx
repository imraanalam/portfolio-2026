import { useMemo, useState } from 'react';

/**
 * The white-label problem from the Shipeezi case study, made playable.
 *
 * A tenant supplies one brand colour. The system has to derive a whole ramp
 * from it and then guarantee that text still passes contrast on every step,
 * in light and dark. Type a hex and watch which steps are actually safe to
 * put text on.
 */

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function hexToRgb(hex) {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

const rgbToHex = ([r, g, b]) =>
  `#${[r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('')}`;

function rgbToHsl([r, g, b]) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return [0, 0, l];
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb([h, s, l]) {
  if (!s) {
    const v = l * 255;
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}

/* WCAG 2.1 relative luminance and contrast ratio. */
function luminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* Eleven steps, matching the Shipeezi ramp shape: the supplied colour keeps
   its hue and saturation, and lightness is redistributed across the scale. */
const STEPS = [0.96, 0.9, 0.82, 0.72, 0.62, 0.52, 0.44, 0.36, 0.28, 0.2, 0.12];

const WHITE = [255, 255, 255];
const BLACK = [13, 13, 15];

export default function BrandRamp() {
  const [input, setInput] = useState('#2b6fff');
  const [surface, setSurface] = useState('light');
  const rgb = hexToRgb(input);
  const valid = Boolean(rgb);

  const pageBg = surface === 'light' ? WHITE : BLACK;

  /* Two questions, because they fail independently and a ramp that answers
     only one of them is the reason white-label breaks in production:

       as text  can this step be read on the page background?
       as fill  if a button is painted this step, does its label survive?

     Asking only "is there some legible foreground" is meaningless: for almost
     any colour, either white or black works, so the check always passes and
     tells you nothing. */
  const ramp = useMemo(() => {
    if (!rgb) return [];
    const [h, s] = rgbToHsl(rgb);
    return STEPS.map((l, i) => {
      const stepRgb = hslToRgb([h, clamp(s, 0.08, 0.98), l]);
      const asText = contrast(stepRgb, pageBg);
      const onWhite = contrast(stepRgb, WHITE);
      const onBlack = contrast(stepRgb, BLACK);
      const fillUsesWhite = onWhite >= onBlack;
      return {
        step: i === 0 ? 50 : i * 100,
        hex: rgbToHex(stepRgb),
        asText,
        asFill: Math.max(onWhite, onBlack),
        fillFg: fillUsesWhite ? 'white' : 'black',
        fg: rgbToHex(fillUsesWhite ? WHITE : BLACK),
      };
    });
  }, [rgb, pageBg]);

  const textSafe = ramp.filter((s) => s.asText >= 4.5).length;

  return (
    <div className="ramp-demo">
      <div className="ramp-controls">
        <label htmlFor="brand-hex" className="t-meta">
          Tenant brand colour
        </label>
        <div className="ramp-input-row">
          <input
            id="brand-hex"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck="false"
            aria-invalid={!valid}
            aria-describedby="brand-hex-help"
            className="ramp-input"
          />
          <input
            type="color"
            value={valid ? rgbToHex(rgb) : '#2b6fff'}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Pick brand colour"
            className="ramp-swatch-input"
          />
        </div>
        <div className="ramp-surface" role="group" aria-label="Page surface">
          {['light', 'dark'].map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={surface === s}
              className={surface === s ? 'is-active' : ''}
              onClick={() => setSurface(s)}
            >
              {s === 'light' ? 'Light page' : 'Dark page'}
            </button>
          ))}
        </div>

        <p id="brand-hex-help" className="t-caption">
          {valid
            ? `${textSafe} of 11 steps are readable as text on a ${surface} page. Flip the surface and the answer changes, which is the whole problem.`
            : 'Not a valid hex value. Try #2b6fff.'}
        </p>
      </div>

      {valid && (
        <ol className="ramp-steps">
          {ramp.map((s) => (
            <li key={s.step} style={{ background: s.hex, color: s.fg }}>
              <span className="ramp-step-n">{s.step}</span>
              <span className="ramp-step-hex">{s.hex}</span>

              <span className="ramp-step-ratio">
                <span className="ramp-measure">
                  Text {s.asText.toFixed(1)}
                  <span className={`ramp-flag${s.asText >= 4.5 ? ' is-pass' : ''}`}>
                    {s.asText >= 4.5 ? 'AA' : s.asText >= 3 ? 'Large' : 'Fail'}
                  </span>
                </span>
                <span className="ramp-measure">
                  Fill {s.asFill.toFixed(1)}
                  <span className={`ramp-flag${s.asFill >= 4.5 ? ' is-pass' : ''}`}>
                    {s.fillFg}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
