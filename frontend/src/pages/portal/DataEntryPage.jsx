import { useMemo, useState } from 'react';
import { Lock, Save } from 'lucide-react';
import {
  Alert,
  Badge,
  EmptyState,
  ErrorState,
  Input,
  Loading,
  Select,
  Textarea,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  getAssignments,
  getAgencyPeriods,
  saveAccomplishment,
} from '../../services/indicatorService';
import { formatDate, formatNumber } from '../../utils/format';
import { nonNegative, required, validateForm, hasErrors } from '../../utils/validate';
import './DataEntryPage.css';

/** Order the worklist so the outstanding items come first. */
const STATUS_ORDER = { returned: 0, not_encoded: 1, pending: 2, approved: 3 };

export default function DataEntryPage() {
  useDocumentTitle('My assigned indicators');

  const { user } = useAuth();
  const [period, setPeriod] = useState('');
  const [openId, setOpenId] = useState(null);
  const [saved, setSaved] = useState(null);

  const periods = useAsync(() => getAgencyPeriods(user.agency), [user.agency]);

  // Default to the most recent period the agency has assignments in.
  const activePeriod = period || periods.data?.[0] || '';

  const assignments = useAsync(
    () => (activePeriod ? getAssignments(user.agency, activePeriod) : Promise.resolve([])),
    [user.agency, activePeriod, saved]
  );

  const rows = useMemo(
    () =>
      [...(assignments.data || [])].sort(
        (a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9)
      ),
    [assignments.data]
  );

  const outstanding = rows.filter(
    (row) => row.status === 'not_encoded' || row.status === 'returned'
  ).length;

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">My assigned indicators</h1>
          <p className="portal-page__lead">
            {user.agency} &middot; Enter your accomplishment against each
            indicator assigned to your agency. The indicator, unit, baseline
            and target are set by DEPDev Region IX and cannot be changed here.
          </p>
        </div>

        {periods.data && periods.data.length > 0 ? (
          <div className="portal-page__control">
            <Select
              label="Reporting period"
              value={activePeriod}
              onChange={(event) => {
                setPeriod(event.target.value);
                setOpenId(null);
              }}
              options={periods.data}
              fieldClassName="field--md u-mb-0"
            />
          </div>
        ) : null}
      </div>

      {saved ? (
        <Alert
          variant="success"
          title="Accomplishment saved"
          onDismiss={() => setSaved(null)}
        >
          <p>
            <strong>{saved.referenceNo}</strong> has been sent to DEPDev
            Region IX for validation. You will be notified if it is returned
            for correction.
          </p>
        </Alert>
      ) : null}

      {outstanding > 0 ? (
        <Alert variant="warning" title="Action needed">
          <p>
            {outstanding}{' '}
            {outstanding === 1 ? 'indicator still needs' : 'indicators still need'}{' '}
            your accomplishment for {activePeriod}.
          </p>
        </Alert>
      ) : null}

      {periods.loading || assignments.loading ? (
        <Loading label="Loading your assigned indicators" />
      ) : null}
      {assignments.error ? <ErrorState onRetry={assignments.reload} /> : null}

      {assignments.data && rows.length === 0 ? (
        <EmptyState
          title="No indicators assigned"
          description={`Your agency has no indicators assigned for ${activePeriod || 'this period'}. Assignments are made by DEPDev Region IX from the plan results matrix.`}
        />
      ) : null}

      <ul className="entry-list">
        {rows.map((record) => (
          <AssignmentRow
            key={record.id}
            record={record}
            open={openId === record.id}
            onToggle={() => setOpenId(openId === record.id ? null : record.id)}
            onSaved={(result) => {
              setSaved(result);
              setOpenId(null);
            }}
            encodedBy={user.agency}
          />
        ))}
      </ul>
    </div>
  );
}

/**
 * One assigned indicator.
 *
 * The assignment itself is shown read-only; only accomplishment, source and
 * remarks are editable, which mirrors what the service will accept.
 */
function AssignmentRow({ record, open, onToggle, onSaved, encodedBy }) {
  const [values, setValues] = useState({
    accomplishment: record.accomplishment || '',
    source: record.source || '',
    remarks: record.remarks || '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(null);

  const locked = record.status === 'approved';
  const panelId = `entry-${record.id}`;

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);

    const found = validateForm(values, {
      accomplishment: (value) =>
        required(value, 'Accomplishment') || nonNegative(value, 'Accomplishment'),
      source: (value) => required(value, 'Data source'),
    });

    if (hasErrors(found)) {
      setErrors(found);
      return;
    }

    setBusy(true);
    try {
      const result = await saveAccomplishment(record.id, values, encodedBy);
      onSaved(result);
    } catch (error) {
      setFailure(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className={`entry entry--${record.status}`}>
      <div className="entry__head">
        <div className="entry__identity">
          <p className="entry__ref">
            {record.referenceNo}
            <Badge status={record.status} />
          </p>
          <h2 className="entry__name">{record.indicator}</h2>
          <p className="entry__outcome">{record.outcome}</p>
        </div>

        <button
          type="button"
          className="btn btn--secondary btn--sm entry__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="btn__label">
            {open ? 'Close' : locked ? 'View record' : 'Enter accomplishment'}
          </span>
        </button>
      </div>

      {/* Assignment values, set by DEPDev and not editable by the agency. */}
      <dl className="entry__assigned">
        <div>
          <dt>Unit</dt>
          <dd>{record.unit}</dd>
        </div>
        <div>
          <dt>Baseline</dt>
          <dd>{formatNumber(record.baseline)}</dd>
        </div>
        <div>
          <dt>Target</dt>
          <dd className="entry__target">{formatNumber(record.target)}</dd>
        </div>
        <div>
          <dt>Accomplishment</dt>
          <dd className="entry__actual">
            {record.accomplishment ? formatNumber(record.accomplishment) : 'Not yet entered'}
          </dd>
        </div>
      </dl>

      {record.status === 'returned' && record.returnReason ? (
        <Alert variant="error" title="Returned for correction">
          <p>{record.returnReason}</p>
          <p className="u-text-sm u-mb-0">
            Returned by {record.validatedBy}. Correct the entry below and save
            it again.
          </p>
        </Alert>
      ) : null}

      {record.status === 'approved' ? (
        <p className="entry__validated">
          <Lock size={14} aria-hidden="true" />
          Validated by {record.validatedBy} on{' '}
          {formatDate(record.dateValidated)}. This record can no longer be
          changed.
        </p>
      ) : null}

      <div className="entry__panel" id={panelId} hidden={!open}>
        {failure ? (
          <Alert variant="error" title="Could not save">
            <p>{failure}</p>
          </Alert>
        ) : null}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-row field-row--2">
            <Input
              label={`Accomplishment (${record.unit})`}
              name="accomplishment"
              inputMode="decimal"
              required
              disabled={locked}
              value={values.accomplishment}
              onChange={setField('accomplishment')}
              error={errors.accomplishment}
              hint={`Target for this period is ${formatNumber(record.target)}.`}
            />
            <Input
              label="Data source"
              name="source"
              required
              disabled={locked}
              value={values.source}
              onChange={setField('source')}
              error={errors.source}
              hint="The report or system this figure was taken from."
            />
          </div>

          <Textarea
            label="Remarks"
            name="remarks"
            rows={3}
            disabled={locked}
            value={values.remarks}
            onChange={setField('remarks')}
            hint="Optional. Note anything DEPDev should know when reviewing this figure."
          />

          {!locked ? (
            <div className="btn-group btn-group--end">
              <button
                type="submit"
                className="btn btn--primary btn--md"
                disabled={busy}
              >
                <span className="btn__icon" aria-hidden="true">
                  <Save size={16} />
                </span>
                <span className="btn__label">
                  {busy ? 'Saving…' : 'Save and send for validation'}
                </span>
              </button>
            </div>
          ) : null}
        </form>
      </div>
    </li>
  );
}
