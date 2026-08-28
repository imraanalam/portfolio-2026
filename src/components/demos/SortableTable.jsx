import { useMemo, useState } from 'react';

/**
 * A live data table, because a table is the component this whole portfolio
 * keeps arguing about and a screenshot of one proves nothing.
 *
 * Sorting is announced rather than implied: aria-sort on the header cell, and
 * the control is the header button itself rather than a separate icon, so the
 * whole label is the target.
 */
const ROWS = [
  { ref: 'SHP-40912', customer: 'Maersk', mode: 'Air', status: 'In transit', volume: 1250 },
  { ref: 'SHP-40918', customer: 'Kuehne+Nagel', mode: 'Sea', status: 'Delayed', volume: 4400 },
  { ref: 'SHP-40921', customer: 'DSV', mode: 'Air', status: 'Cleared', volume: 320 },
  { ref: 'SHP-40930', customer: 'Maersk', mode: 'Road', status: 'In transit', volume: 880 },
  { ref: 'SHP-40944', customer: 'DB Schenker', mode: 'Sea', status: 'Delayed', volume: 6100 },
];

const COLUMNS = [
  { key: 'ref', label: 'Reference', numeric: false },
  { key: 'customer', label: 'Customer', numeric: false },
  { key: 'mode', label: 'Mode', numeric: false },
  { key: 'status', label: 'Status', numeric: false },
  { key: 'volume', label: 'Volume (ft³)', numeric: true },
];

export default function SortableTable() {
  const [sort, setSort] = useState({ key: 'ref', dir: 'asc' });

  const rows = useMemo(() => {
    const { key, dir } = sort;
    const sorted = [...ROWS].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === 'number') return av - bv;
      return String(av).localeCompare(String(bv));
    });
    return dir === 'asc' ? sorted : sorted.reverse();
  }, [sort]);

  const toggle = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  return (
    <div className="demo-table-wrap">
      <table className="demo-table">
        <caption className="sr-only">
          Shipments, sortable by any column. Currently sorted by {sort.key}, {sort.dir}ending.
        </caption>
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={col.numeric ? 'is-numeric' : undefined}
                aria-sort={
                  sort.key === col.key
                    ? sort.dir === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <button type="button" onClick={() => toggle(col.key)}>
                  {col.label}
                  <span className="demo-table-caret" aria-hidden="true">
                    {sort.key === col.key ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.ref}>
              <td>{r.ref}</td>
              <td>{r.customer}</td>
              <td>{r.mode}</td>
              <td>
                <span className={`status status-${r.status.toLowerCase().replace(/\s/g, '-')}`}>
                  {r.status}
                </span>
              </td>
              <td className="is-numeric">{r.volume.toLocaleString('en-US')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
