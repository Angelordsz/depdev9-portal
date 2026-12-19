import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  Alert,
  ErrorState,
  Loading,
  PerformanceSummary,
  Select,
  Table,
} from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  getAgencyCompliance,
  getAllPeriods,
  getIndicators,
} from '../../services/indicatorService';
import { performanceBand, summarise } from '../../utils/performance';
import { formatDate } from '../../utils/format';
import './DashboardPage.css';

/**
 * Monitoring dashboard for DEPDev personnel.
 *
 * Shows the state of reporting for one period: how many records are at each
 * stage, how the approved ones performed against target, and which agencies
 * still have outstanding entries.
 *
 * Performance is computed from approved records only. Including unvalidated
 * figures would let an agency's own unchecked numbers move the regional
 * picture, which is the situation this portal exists to prevent.
 */
export default function DashboardPage() {
  useDocumentTitle('Dashboard');

  const [period, setPeriod] = useState('');

  const periods = useAsync(() => getAllPeriods(), []);
  const records = useAsync(() => getIndicators(), []);

  const activePeriod = period || periods.data?.[0] || '';

  const compliance = useAsync(
    () => (activePeriod ? getAgencyCompliance(activePeriod) : Promise.resolve([])),
    [activePeriod]
  );

  const scoped = useMemo(
    () =>
      (records.data || []).filter(
        (record) => !activePeriod || record.reportingPeriod === activePeriod
      ),
    [records.data, activePeriod]
  );

  const counts = useMemo(() => {
    const tally = { assigned: scoped.length, approved: 0, pending: 0, returned: 0, notEncoded: 0 };
    for (const record of scoped) {
      if (record.status === 'approved') tally.approved += 1;
      else if (record.status === 'pending') tally.pending += 1;
      else if (record.status === 'returned') tally.returned += 1;
      else tally.notEncoded += 1;
    }
    return tally;
  }, [scoped]);

  // Only validated records inform the performance picture.
  const summary = useMemo(
    () =>
      summarise(
        scoped
          .filter((record) => record.status === 'approved')
          .map((record) => ({ ...record, band: performanceBand(record) }))
      ),
    [scoped]
  );

  const recent = useMemo(
    () =>
      (records.data || [])
        .filter((record) => record.status === 'approved' && record.dateValidated)
        .sort((a, b) => (a.dateValidated < b.dateValidated ? 1 : -1))
        .slice(0, 5),
    [records.data]
  );

  const loading = records.loading || periods.loading;

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Monitoring dashboard</h1>
          <p className="portal-page__lead">
            Reporting status and validated performance for the selected
            period, across all participating agencies.
          </p>
        </div>

        {periods.data && periods.data.length > 0 ? (
          <div className="portal-page__control">
            <Select
              label="Reporting period"
              value={activePeriod}
              onChange={(event) => setPeriod(event.target.value)}
              options={periods.data}
              fieldClassName="field--md u-mb-0"
            />
          </div>
        ) : null}
      </div>

      {loading ? <Loading label="Loading dashboard" /> : null}
      {records.error ? <ErrorState onRetry={records.reload} /> : null}

      {records.data ? (
        <>
          {counts.pending > 0 ? (
            <Alert variant="warning" title="Records awaiting your review">
              <p>
                {counts.pending}{' '}
                {counts.pending === 1 ? 'record has' : 'records have'} been
                encoded by agencies and{' '}
                {counts.pending === 1 ? 'is' : 'are'} waiting for validation.{' '}
                <Link to="/portal/validation">Open the validation queue</Link>.
              </p>
            </Alert>
          ) : null}

          {/* ------------------------------------------------ Stat tiles */}
          <ul className="tiles">
            <li className="stat">
              <span className="stat__value">{counts.assigned}</span>
              <span className="stat__label">Indicators assigned</span>
              <span className="stat__meta">{activePeriod}</span>
            </li>
            <li className="stat stat--approved">
              <span className="stat__value">{counts.approved}</span>
              <span className="stat__label">Validated and published</span>
              <span className="stat__meta">Visible on the public register</span>
            </li>
            <li className="stat stat--review">
              <span className="stat__value">{counts.pending}</span>
              <span className="stat__label">Awaiting validation</span>
              <span className="stat__meta">
                {counts.pending > 0 ? (
                  <Link to="/portal/validation">Review now</Link>
                ) : (
                  'Queue is clear'
                )}
              </span>
            </li>
            <li className="stat stat--returned">
              <span className="stat__value">{counts.returned}</span>
              <span className="stat__label">Returned for correction</span>
              <span className="stat__meta">With the encoding agency</span>
            </li>
            <li className="stat">
              <span className="stat__value">{counts.notEncoded}</span>
              <span className="stat__label">Not yet encoded</span>
              <span className="stat__meta">Outstanding with agencies</span>
            </li>
          </ul>

          <div className="dash-grid">
            {/* --------------------------------------- Performance */}
            <div className="dash-grid__side">
              <PerformanceSummary
                summary={summary}
                headingId="dash-performance"
              />
              <p className="dash-note">
                Based on the {counts.approved} validated{' '}
                {counts.approved === 1 ? 'record' : 'records'} for{' '}
                {activePeriod}. Records still awaiting validation are not
                counted.
              </p>
            </div>

            {/* --------------------------------------- Compliance */}
            <div className="dash-grid__main">
              <div className="section__header">
                <h2 className="section__title">Agency reporting status</h2>
                <span className="u-text-sm u-text-muted">
                  Least complete first
                </span>
              </div>

              {compliance.loading ? <Loading label="Loading agency status" /> : null}
              {compliance.error ? <ErrorState onRetry={compliance.reload} /> : null}

              {compliance.data && compliance.data.length > 0 ? (
                <Table caption={`Reporting status by agency for ${activePeriod}`}>
                  <thead>
                    <tr>
                      <th scope="col">Agency</th>
                      <th scope="col" className="is-numeric">Assigned</th>
                      <th scope="col" className="is-numeric">Encoded</th>
                      <th scope="col" className="is-numeric">Approved</th>
                      <th scope="col">Completion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compliance.data.map((row) => (
                      <tr key={row.agency}>
                        <th scope="row">
                          <span className="dash-agency">{row.agency}</span>
                          <span className="dash-agency__full">{row.agencyFull}</span>
                        </th>
                        <td className="is-numeric">{row.assigned}</td>
                        <td className="is-numeric">{row.reported}</td>
                        <td className="is-numeric">{row.approved}</td>
                        <td>
                          <div className="dash-meter">
                            <div className="dash-meter__track" aria-hidden="true">
                              <div
                                className={`dash-meter__fill ${
                                  row.completion === 100 ? 'is-complete' : ''
                                }`.trim()}
                                style={{ width: `${row.completion}%` }}
                              />
                            </div>
                            <span className="dash-meter__value">
                              {row.completion}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : null}

              {/* ------------------------------------ Recently validated */}
              <div className="section__header dash-recent__header">
                <h2 className="section__title">Recently validated</h2>
                <Link className="section__link" to="/development-data">
                  View public register
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <ul className="dash-recent">
                {recent.map((record) => (
                  <li className="dash-recent__item" key={record.id}>
                    <div>
                      <p className="dash-recent__name">{record.indicator}</p>
                      <p className="dash-recent__meta">
                        {record.agency} &middot; {record.reportingPeriod}
                      </p>
                    </div>
                    <p className="dash-recent__date">
                      Validated {formatDate(record.dateValidated)}
                      <span>by {record.validatedBy}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
