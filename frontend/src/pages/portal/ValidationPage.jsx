import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  Alert,
  Badge,
  EmptyState,
  ErrorState,
  Loading,
  Modal,
  Textarea,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  approveIndicator,
  getPendingValidation,
  returnIndicator,
} from '../../services/indicatorService';
import { achievementRate, performanceBand } from '../../utils/performance';
import { PerformanceTag } from '../../components/ui';
import { formatDate, formatNumber } from '../../utils/format';
import './ValidationPage.css';

/**
 * DEPDev validation queue.
 *
 * Each record shows what the agency entered alongside the target it was
 * assigned and the source cited, which is what a reviewer needs to make a
 * decision. Approving publishes the record; returning it requires a written
 * reason, because the agency has to know what to correct.
 */
export default function ValidationPage() {
  useDocumentTitle('Validation queue');

  const { user } = useAuth();
  const [version, setVersion] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const [returning, setReturning] = useState(null);

  const queue = useAsync(() => getPendingValidation(), [version]);
  const records = queue.data || [];

  const refresh = () => setVersion((v) => v + 1);

  const handleApprove = async (record) => {
    await approveIndicator(record.id, user.agency);
    setOutcome({
      variant: 'success',
      title: 'Record approved',
      message: `${record.referenceNo} has been validated and now appears on the dashboard and the public register.`,
    });
    refresh();
  };

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Validation queue</h1>
          <p className="portal-page__lead">
            Records encoded by agencies, awaiting review. Approving a record
            publishes it to the dashboard and the public register; returning
            it sends it back to the agency for correction.
          </p>
        </div>
      </div>

      {outcome ? (
        <Alert
          variant={outcome.variant}
          title={outcome.title}
          onDismiss={() => setOutcome(null)}
        >
          <p>{outcome.message}</p>
        </Alert>
      ) : null}

      {queue.loading ? <Loading label="Loading the validation queue" /> : null}
      {queue.error ? <ErrorState onRetry={queue.reload} /> : null}

      {queue.data && records.length === 0 ? (
        <EmptyState
          title="Nothing awaiting validation"
          description="Every record encoded by agencies has been reviewed. New entries will appear here as agencies submit them."
        />
      ) : null}

      {records.length > 0 ? (
        <>
          <p className="validation__count" aria-live="polite">
            <strong>{records.length}</strong>{' '}
            {records.length === 1 ? 'record' : 'records'} awaiting review,
            oldest first.
          </p>

          <ul className="validation-list">
            {records.map((record) => {
              const rate = achievementRate(record);
              const band = performanceBand(record);

              return (
                <li className="validation" key={record.id}>
                  <div className="validation__head">
                    <div>
                      <p className="validation__ref">
                        {record.referenceNo}
                        <Badge status={record.status} />
                      </p>
                      <h2 className="validation__name">{record.indicator}</h2>
                      <p className="validation__meta">
                        {record.agencyFull} &middot; {record.reportingPeriod}
                      </p>
                    </div>
                    <PerformanceTag band={band} />
                  </div>

                  <dl className="validation__figures">
                    <div>
                      <dt>Baseline</dt>
                      <dd>{formatNumber(record.baseline)}</dd>
                    </div>
                    <div>
                      <dt>Target</dt>
                      <dd>{formatNumber(record.target)}</dd>
                    </div>
                    <div>
                      <dt>Reported</dt>
                      <dd className="validation__actual">
                        {formatNumber(record.accomplishment)}
                      </dd>
                    </div>
                    <div>
                      <dt>Against target</dt>
                      <dd>{rate === null ? '—' : `${rate}%`}</dd>
                    </div>
                  </dl>

                  <dl className="validation__detail">
                    <dt>Data source cited</dt>
                    <dd>{record.source || <em>No source cited</em>}</dd>
                    <dt>Remarks from the agency</dt>
                    <dd>{record.remarks || <em>None</em>}</dd>
                    <dt>Encoded by</dt>
                    <dd>
                      {record.encodedBy} on {formatDate(record.dateEncoded)}
                    </dd>
                  </dl>

                  {!record.source ? (
                    <Alert variant="warning" title="No data source cited">
                      <p>
                        This record does not cite where the figure came from.
                        Consider returning it for completion.
                      </p>
                    </Alert>
                  ) : null}

                  <div className="btn-group btn-group--end validation__actions">
                    <button
                      type="button"
                      className="btn btn--danger btn--md"
                      onClick={() => setReturning(record)}
                    >
                      <span className="btn__icon" aria-hidden="true">
                        <RotateCcw size={16} />
                      </span>
                      <span className="btn__label">Return for correction</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary btn--md"
                      onClick={() => handleApprove(record)}
                    >
                      <span className="btn__icon" aria-hidden="true">
                        <Check size={16} />
                      </span>
                      <span className="btn__label">Approve and publish</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}

      <ReturnDialog
        record={returning}
        onClose={() => setReturning(null)}
        onReturned={(record) => {
          setReturning(null);
          setOutcome({
            variant: 'info',
            title: 'Record returned',
            message: `${record.referenceNo} has been returned to ${record.agency} for correction.`,
          });
          refresh();
        }}
        validatedBy={user.agency}
      />
    </div>
  );
}

/**
 * Return dialog.
 *
 * A reason is mandatory: the agency cannot act on a rejection that does not
 * say what is wrong. The service enforces the same minimum, so the rule
 * holds even if this form is bypassed.
 */
function ReturnDialog({ record, onClose, onReturned, validatedBy }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError(null);
    setBusy(true);
    try {
      await returnIndicator(record.id, reason, validatedBy);
      setReason('');
      onReturned(record);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  };

  if (!record) return null;

  return (
    <Modal
      isOpen={Boolean(record)}
      onClose={onClose}
      title="Return record for correction"
      description={`${record.referenceNo} — ${record.indicator}`}
      footer={
        <div className="btn-group btn-group--end">
          <button
            type="button"
            className="btn btn--subtle btn--md"
            onClick={onClose}
            disabled={busy}
          >
            <span className="btn__label">Cancel</span>
          </button>
          <button
            type="button"
            className="btn btn--danger btn--md"
            onClick={submit}
            disabled={busy}
          >
            <span className="btn__label">
              {busy ? 'Returning…' : 'Return to agency'}
            </span>
          </button>
        </div>
      }
    >
      <Textarea
        label="Reason for returning this record"
        required
        rows={4}
        value={reason}
        onChange={(event) => {
          setReason(event.target.value);
          setError(null);
        }}
        error={error}
        hint="State plainly what the agency needs to correct or supply. This is shown to them on their data entry page."
      />
    </Modal>
  );
}
