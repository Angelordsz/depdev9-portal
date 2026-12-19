import {
  PERFORMANCE,
  PERFORMANCE_LABELS,
  PERFORMANCE_ORDER,
} from '../../utils/performance';
import './PerformanceSummary.css';

/**
 * Breakdown of indicator records across the four performance bands.
 *
 * Doubles as a filter: selecting a band narrows the table beside it, so a
 * reader can go straight to the records below target without scrolling
 * the full register.
 *
 * The ring is drawn with a conic gradient and carries the running total in
 * its centre. It is marked aria-hidden because the labelled counts beneath
 * it state the same figures - which also keeps the panel correct in print,
 * where background graphics are usually dropped.
 */
export default function PerformanceSummary({
  summary,
  activeBand = '',
  onBandChange,
  headingId = 'performance-summary-heading',
}) {
  const { total, counts, shares } = summary;

  // Without a change handler this is a read-only breakdown. Rendering radio
  // buttons that do nothing would be worse than rendering none.
  const interactive = typeof onBandChange === 'function';

  // Conic-gradient stops, walking the four bands in order. A band with no
  // records produces a zero-width segment, which is harmless.
  let cursor = 0;
  const segments = PERFORMANCE_ORDER.map((band) => {
    const start = cursor;
    cursor += shares[band];
    return `var(--perf-${band}) ${start}% ${cursor}%`;
  }).join(', ');

  const ringStyle =
    total > 0
      ? { background: `conic-gradient(${segments})` }
      : { background: 'var(--color-gray-200)' };

  const percent = (band) =>
    total === 0 ? 0 : Math.round((counts[band] / total) * 100);

  return (
    <section className="perf" aria-labelledby={headingId}>
      <h2 className="perf__heading" id={headingId}>
        Performance against target
      </h2>

      <div className="perf__chart">
        <div className="perf__ring" style={ringStyle} aria-hidden="true">
          <span className="perf__ring-hole">
            <span className="perf__ring-value">{total}</span>
            <span className="perf__ring-label">
              {total === 1 ? 'indicator' : 'indicators'}
            </span>
          </span>
        </div>
      </div>

      {interactive ? (
        /* Radio group rather than checkboxes: exactly one band applies at a
           time, and "All records" returns to the full set. */
        <fieldset className="perf__filter">
          <legend className="u-visually-hidden">Filter by performance</legend>

          <label className="perf__option">
            <input
              type="radio"
              name="performance-band"
              className="perf__radio"
              value=""
              checked={activeBand === ''}
              onChange={() => onBandChange('')}
            />
            <span className="perf__swatch perf__swatch--all" aria-hidden="true" />
            <span className="perf__option-label">All records</span>
            <span className="perf__count">{total}</span>
          </label>

          {PERFORMANCE_ORDER.map((band) => (
            <label className="perf__option" key={band}>
              <input
                type="radio"
                name="performance-band"
                className="perf__radio"
                value={band}
                checked={activeBand === band}
                onChange={() => onBandChange(band)}
                disabled={counts[band] === 0 && activeBand !== band}
              />
              <span
                className={`perf__swatch perf__swatch--${band}`}
                aria-hidden="true"
              />
              <span className="perf__option-label">
                {PERFORMANCE_LABELS[band]}
              </span>
              <span className="perf__share">{percent(band)}%</span>
              <span className="perf__count">{counts[band]}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <dl className="perf__breakdown">
          {PERFORMANCE_ORDER.map((band) => (
            <div className="perf__option perf__option--static" key={band}>
              <dt className="perf__option-label">
                <span
                  className={`perf__swatch perf__swatch--${band}`}
                  aria-hidden="true"
                />
                {PERFORMANCE_LABELS[band]}
              </dt>
              <dd className="perf__share">{percent(band)}%</dd>
              <dd className="perf__count">{counts[band]}</dd>
            </div>
          ))}
        </dl>
      )}

      <p className="perf__note">
        Above target is 105% of target or more; on target is 95% to 105%.
        Indicators where a lower value is better, such as unemployment, are
        assessed on the same scale.
      </p>
    </section>
  );
}

export { PERFORMANCE };
