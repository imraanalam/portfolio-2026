import { useState } from 'react';

/**
 * The Shipeezi filter, reduced to its argument and made operable.
 *
 * Two things are worth feeling rather than reading about: the value control
 * changing with the column type, and the add link disappearing at three
 * conditions rather than going disabled.
 */

const COLUMNS = {
  Reference: { type: 'text' },
  Customer: { type: 'text' },
  Status: { type: 'enum', options: ['In transit', 'Delayed', 'Cleared', 'Draft'] },
  Mode: { type: 'enum', options: ['Air', 'Sea', 'Road'] },
  ETA: { type: 'date' },
};

const OPERATORS = {
  text: ['Starts with', 'Contains', 'Does not contain', 'Ends with', 'Equals', 'Not equals'],
  enum: ['Is', 'Is not', 'Is any of'],
  date: ['On', 'Before', 'After', 'Between'],
};

const MAX = 3;
let nextId = 1;

const blankRow = () => ({ id: nextId++, column: 'Reference', operator: 'Starts with', value: '' });

export default function FilterBuilder() {
  const [scope, setScope] = useState('all');
  const [rows, setRows] = useState([blankRow()]);

  const update = (id, patch) =>
    setRows((rs) =>
      rs.map((r) => {
        if (r.id !== id) return r;
        const next = { ...r, ...patch };
        // Changing the column invalidates the operator and the value. The
        // dependency runs strictly left to right, which is what makes an
        // invalid combination unrepresentable rather than merely rejected.
        if (patch.column) {
          next.operator = OPERATORS[COLUMNS[patch.column].type][0];
          next.value = '';
        }
        return next;
      }),
    );

  const sentence = rows
    .filter((r) => r.value)
    .map((r) => `${r.column} ${r.operator.toLowerCase()} ${r.value}`)
    .join(scope === 'all' ? ' and ' : ' or ');

  return (
    <div className="fb">
      <div className="fb-scope">
        <span className="t-meta">Match</span>
        <div className="fb-segmented" role="group" aria-label="Match scope">
          {['all', 'any'].map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scope === s}
              className={scope === s ? 'is-active' : ''}
              onClick={() => setScope(s)}
            >
              {s === 'all' ? 'All conditions' : 'Any condition'}
            </button>
          ))}
        </div>
      </div>

      <ol className="fb-rows">
        {rows.map((row, i) => {
          const meta = COLUMNS[row.column];
          return (
            <li key={row.id} className="fb-row">
              <span className="fb-joiner t-meta">
                {i === 0 ? 'Where' : scope === 'all' ? 'and' : 'or'}
              </span>

              <label className="sr-only" htmlFor={`col-${row.id}`}>
                Column for condition {i + 1}
              </label>
              <select
                id={`col-${row.id}`}
                value={row.column}
                onChange={(e) => update(row.id, { column: e.target.value })}
              >
                {Object.keys(COLUMNS).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>

              <label className="sr-only" htmlFor={`op-${row.id}`}>
                Operator for condition {i + 1}
              </label>
              <select
                id={`op-${row.id}`}
                value={row.operator}
                onChange={(e) => update(row.id, { operator: e.target.value })}
              >
                {OPERATORS[meta.type].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>

              <label className="sr-only" htmlFor={`val-${row.id}`}>
                Value for condition {i + 1}
              </label>
              {/* The value control is the whole point: a calendar for dates and
                  the real list for statuses, so most input errors stop being
                  possible rather than being caught afterwards. */}
              {meta.type === 'date' ? (
                <input
                  id={`val-${row.id}`}
                  type="date"
                  value={row.value}
                  onChange={(e) => update(row.id, { value: e.target.value })}
                />
              ) : meta.type === 'enum' ? (
                <select
                  id={`val-${row.id}`}
                  value={row.value}
                  onChange={(e) => update(row.id, { value: e.target.value })}
                >
                  <option value="">Choose…</option>
                  {meta.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={`val-${row.id}`}
                  type="text"
                  placeholder="Type a value"
                  value={row.value}
                  onChange={(e) => update(row.id, { value: e.target.value })}
                />
              )}

              {rows.length > 1 && (
                <button
                  type="button"
                  className="fb-remove"
                  onClick={() => setRows((rs) => rs.filter((r) => r.id !== row.id))}
                  aria-label={`Remove condition ${i + 1}`}
                >
                  &times;
                </button>
              )}
            </li>
          );
        })}
      </ol>

      {/* At the ceiling the link is gone, not disabled. A greyed control
          invites a click and then explains a refusal. */}
      {rows.length < MAX && (
        <button
          type="button"
          className="fb-add"
          onClick={() => setRows((rs) => [...rs, blankRow()])}
        >
          + Add condition
        </button>
      )}

      <p className="fb-readback" aria-live="polite">
        {sentence ? (
          <>
            <span className="t-meta">Reads as</span> {sentence}
          </>
        ) : (
          <span className="t-caption">Set a value to see the query read back.</span>
        )}
      </p>
    </div>
  );
}
