import { Fragment, useMemo, useState } from 'react';
import { Printer, Search, X } from 'lucide-react';
import { Alert, Breadcrumb, Combobox, EmptyState } from '../../components/ui';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  MATRIX_SOURCE,
  MATRIX_YEARS,
  RDP_CHAPTERS,
  chapterLabel,
} from '../../data/rdpResultsMatrix';
import { agency } from '../../data/agency';
import { formatDate } from '../../utils/format';
import './DevelopmentDataPage.css';

const { accomplishment: ACC_YEARS, target: TARGET_YEARS } = MATRIX_YEARS;
const COLUMN_COUNT = 3 + ACC_YEARS.length + TARGET_YEARS.length + 1;

/** Every indicator, flattened once, carrying its chapter and outcome. */
const ALL_ROWS = RDP_CHAPTERS.flatMap((chapter) =>
  chapter.outcomes.flatMap((outcome, outcomeIndex) =>
    outcome.indicators.map((indicator, index) => ({
      ...indicator,
      key: `${chapter.id}-${outcomeIndex}-${index}`,
      chapterId: chapter.id,
      outcomeIndex,
    }))
  )
);

const AGENCY_OPTIONS = [...new Set(ALL_ROWS.map((r) => r.agency))].sort();
const CHAPTER_OPTIONS = RDP_CHAPTERS.map((chapter) => ({
  value: chapter.id,
  label: chapterLabel(chapter),
}));

/** A blank cell in the source is shown as "n.d." (no data). */
function Value({ value }) {
  if (value === null || value === undefined || value === '') {
    return <span className="matrix-nd">n.d.</span>;
  }
  return value;
}

/**
 * Public view of the Regional Development Plan results matrix.
 *
 * Laid out the way the RDP itself presents it: core indicators grouped by
 * chapter and outcome, with the baseline, yearly accomplishments, the
 * 2025-2028 targets, means of verification and responsible agency.
 * Figures come from the client's RDP Midterm Update (data/rdpResultsMatrix).
 */
export default function DevelopmentDataPage() {
  useDocumentTitle('Development Data');

  const [search, setSearch] = useState('');
  const [agencyFilter, setAgencyFilter] = useState('');
  const [chapterFilter, setChapterFilter] = useState('');

  const activeFilterCount =
    (search.trim() ? 1 : 0) + (agencyFilter ? 1 : 0) + (chapterFilter ? 1 : 0);

  const clearAll = () => {
    setSearch('');
    setAgencyFilter('');
    setChapterFilter('');
  };

  // Filter the flat list, then rebuild the chapter > outcome grouping so
  // empty groups disappear instead of leaving bare headings.
  const { groups, total, agencyCount } = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = ALL_ROWS.filter((r) => {
      if (agencyFilter && r.agency !== agencyFilter) return false;
      if (chapterFilter && r.chapterId !== chapterFilter) return false;
      if (term) {
        const haystack = `${r.indicator} ${r.agency} ${r.mov}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    const result = RDP_CHAPTERS.map((chapter) => ({
      chapter,
      outcomes: chapter.outcomes
        .map((outcome, outcomeIndex) => ({
          title: outcome.title,
          rows: matches.filter(
            (r) => r.chapterId === chapter.id && r.outcomeIndex === outcomeIndex
          ),
        }))
        .filter((outcome) => outcome.rows.length > 0),
    })).filter((group) => group.outcomes.length > 0);

    return {
      groups: result,
      total: matches.length,
      agencyCount: new Set(matches.map((r) => r.agency)).size,
    };
  }, [search, agencyFilter, chapterFilter]);

  return (
    <>
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Development Data' }]}
      />

      <div className="page">
        <div className="container">
          <div className="page__header">
            <h1 className="page__title">Development Data</h1>
            <p className="page__lead">
              Core indicators of the {agency.plan.title}, with the baseline,
              yearly accomplishment and the updated targets for 2025 to 2028,
              as reported in the Plan&rsquo;s midterm update.
            </p>
          </div>

          {/* Printed copies must identify their source; hidden on screen. */}
          <div className="print-header">
            <strong>{agency.fullName}</strong>
            <br />
            Core indicator results matrix &mdash; {agency.plan.shortTitle}
            <br />
            Source: {MATRIX_SOURCE}
            <br />
            Printed on {formatDate(new Date())}
          </div>

          {/* ------------------------------------------------ Filter bar */}
          <section className="matrix-filters u-no-print" aria-label="Search and filter">
            <div className="matrix-filters__search">
              <label className="combobox__label" htmlFor="data-search">
                Keyword search
              </label>
              <div className="search-input">
                <Search className="search-input__icon" size={18} aria-hidden="true" />
                <input
                  id="data-search"
                  type="search"
                  className="control search-input__control"
                  placeholder="Indicator, agency or means of verification"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            <Combobox
              label="Plan chapter"
              value={chapterFilter}
              onChange={setChapterFilter}
              options={CHAPTER_OPTIONS}
              allLabel="All chapters"
              placeholder="Search chapters"
            />

            <Combobox
              label="Responsible agency"
              value={agencyFilter}
              onChange={setAgencyFilter}
              options={AGENCY_OPTIONS}
              allLabel="All agencies"
              placeholder="Search agencies"
            />
          </section>

          <div className="data-results__bar">
            <p className="data-results__count" aria-live="polite">
              <strong>{total}</strong> core {total === 1 ? 'indicator' : 'indicators'}
              {' '}from <strong>{agencyCount}</strong>{' '}
              {agencyCount === 1 ? 'agency' : 'agencies'}
              {activeFilterCount ? ' matching your filters' : ''}
            </p>
            <div className="data-results__actions u-no-print">
              {activeFilterCount ? (
                <button
                  type="button"
                  className="btn btn--subtle btn--sm"
                  onClick={clearAll}
                >
                  <span className="btn__icon" aria-hidden="true">
                    <X size={16} />
                  </span>
                  <span className="btn__label">
                    Clear filters ({activeFilterCount})
                  </span>
                </button>
              ) : null}
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => window.print()}
              >
                <span className="btn__icon" aria-hidden="true">
                  <Printer size={16} />
                </span>
                <span className="btn__label">Print</span>
              </button>
            </div>
          </div>

          {total === 0 ? (
            <EmptyState
              title="No indicators match your search"
              description="Try a different keyword, or clear the filters to see the full results matrix."
              action={
                <button
                  type="button"
                  className="btn btn--secondary btn--md"
                  onClick={clearAll}
                >
                  <span className="btn__label">Clear all filters</span>
                </button>
              }
            />
          ) : (
            <div
              className="matrix-wrap"
              tabIndex={0}
              role="group"
              aria-label="Core indicator results matrix"
            >
              <table className="matrix">
                <caption className="u-visually-hidden">
                  Core indicator results matrix showing baseline, accomplishment
                  for {ACC_YEARS.join(', ')}, targets for {TARGET_YEARS[0]} to{' '}
                  {TARGET_YEARS[TARGET_YEARS.length - 1]}, means of verification
                  and responsible agency, grouped by plan chapter and outcome
                </caption>
                <colgroup>
                  <col className="matrix__col-indicator" />
                  <col className="matrix__col-num" />
                  {ACC_YEARS.map((y) => (
                    <col key={`a${y}`} className="matrix__col-num" />
                  ))}
                  {TARGET_YEARS.map((y) => (
                    <col key={`t${y}`} className="matrix__col-num" />
                  ))}
                  <col className="matrix__col-mov" />
                  <col className="matrix__col-agency" />
                </colgroup>

                <thead>
                  <tr>
                    <th scope="col" rowSpan={2} className="matrix__h-indicator">
                      Core Indicator
                    </th>
                    <th scope="col" rowSpan={2}>
                      Baseline
                      <span className="matrix__h-sub">Value (Year)</span>
                    </th>
                    <th scope="colgroup" colSpan={ACC_YEARS.length} className="matrix__h-group">
                      Accomplishment
                    </th>
                    <th scope="colgroup" colSpan={TARGET_YEARS.length} className="matrix__h-group matrix__h-group--target">
                      Target
                    </th>
                    <th scope="col" rowSpan={2}>
                      Means of Verification
                    </th>
                    <th scope="col" rowSpan={2}>
                      Responsible Agency
                    </th>
                  </tr>
                  <tr>
                    {ACC_YEARS.map((y) => (
                      <th key={`a${y}`} scope="col" className="matrix__h-year">
                        {y}
                      </th>
                    ))}
                    {TARGET_YEARS.map((y) => (
                      <th key={`t${y}`} scope="col" className="matrix__h-year matrix__h-year--target">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>

                {groups.map(({ chapter, outcomes }) => (
                  <tbody key={chapter.id}>
                    <tr className="matrix__chapter">
                      <th scope="rowgroup" colSpan={COLUMN_COUNT}>
                        {chapterLabel(chapter)}
                      </th>
                    </tr>

                    {outcomes.map((outcome) => (
                      <Fragment key={outcome.title}>
                        <tr className="matrix__outcome">
                          <th scope="rowgroup" colSpan={COLUMN_COUNT}>
                            {outcome.title}
                          </th>
                        </tr>

                        {outcome.rows.map((r) => (
                          <tr key={r.key} className="matrix__row">
                            <th scope="row" className="matrix__indicator">
                              {r.indicator}
                              {r.note ? (
                                <span className="matrix__note">* {r.note}</span>
                              ) : null}
                            </th>
                            <td className="matrix__num">
                              <Value value={r.baseline} />
                              {r.baselineYear ? (
                                <span className="matrix__year">({r.baselineYear})</span>
                              ) : null}
                            </td>
                            {ACC_YEARS.map((y) => (
                              <td
                                key={`a${y}`}
                                className={`matrix__num matrix__acc${
                                  y === ACC_YEARS[ACC_YEARS.length - 1] ? ' matrix__acc--latest' : ''
                                }`}
                              >
                                <Value value={r.accomplishment[y]} />
                              </td>
                            ))}
                            {Array.isArray(r.target) ? (
                              r.target.map((value, i) => (
                                <td key={`t${TARGET_YEARS[i]}`} className="matrix__num matrix__target">
                                  <Value value={value} />
                                </td>
                              ))
                            ) : (
                              <td
                                colSpan={TARGET_YEARS.length}
                                className="matrix__num matrix__target matrix__target--span"
                              >
                                {r.target}
                              </td>
                            )}
                            <td className="matrix__mov">{r.mov}</td>
                            <td className="matrix__agency">{r.agency}</td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          )}

          <Alert variant="info" title="How to read this matrix">
            <p>
              Figures are taken from the {MATRIX_SOURCE}. The baseline year is
              shown in brackets. <strong>n.d.</strong> means no data has been
              reported yet. The midterm update was prepared before 2025 ended,
              so 2025 accomplishments will appear once agencies submit them
              and {agency.shortName} validates them. A single target spanning
              2025 to 2028 applies to the whole period. <strong>Actual</strong>{' '}
              means the target is set at the actual figure for that year, and an
              asterisk (*) marks a target the source qualifies in a footnote.
            </p>
          </Alert>
        </div>
      </div>
    </>
  );
}
