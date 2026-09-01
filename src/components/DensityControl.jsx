import { useRef } from 'react';
import { LEVELS, useDensity } from '@/hooks/useDensity';

const COPY = {
  terse: { label: 'Terse', note: 'The argument only' },
  standard: { label: 'Standard', note: 'Argument and evidence' },
  full: { label: 'Full', note: 'Every artefact and caveat' },
};

/**
 * The lever, as a real radiogroup rather than a styled slider.
 *
 * A slider would look more like a control and behave worse: three named
 * states are a choice, not a continuum, and arrow-key semantics on a
 * radiogroup are already understood. The rail behind it is presentational.
 */
export default function DensityControl({ compact = false }) {
  const { density, setDensity } = useDensity();
  const ref = useRef(null);

  const onKeyDown = (e) => {
    const i = LEVELS.indexOf(density);
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = LEVELS[Math.min(i + 1, 2)];
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = LEVELS[Math.max(i - 1, 0)];
    if (e.key === 'Home') next = LEVELS[0];
    if (e.key === 'End') next = LEVELS[2];
    if (!next) return;
    e.preventDefault();
    setDensity(next);
    ref.current?.querySelector(`[data-level="${next}"]`)?.focus();
  };

  return (
    <div className={`density${compact ? ' is-compact' : ''}`}>
      {!compact && (
        <p className="density-legend" id="density-legend">
          How much of this site do you want?
        </p>
      )}

      <div
        className="density-rail"
        role="radiogroup"
        aria-labelledby={compact ? undefined : 'density-legend'}
        aria-label={compact ? 'Detail level' : undefined}
        onKeyDown={onKeyDown}
        ref={ref}
      >
        {LEVELS.map((level) => {
          const on = density === level;
          return (
            <button
              key={level}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              data-level={level}
              className={`density-step${on ? ' is-on' : ''}`}
              onClick={() => setDensity(level)}
            >
              <span className="density-dot" aria-hidden="true" />
              <span className="density-label">{COPY[level].label}</span>
            </button>
          );
        })}
      </div>

      {!compact && (
        <p className="density-note" aria-live="polite">
          {COPY[density].note}
        </p>
      )}
    </div>
  );
}
