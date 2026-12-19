import { useRef, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import {
  Alert,
  Badge,
  ConfirmModal,
  EmptyState,
  ErrorState,
  Input,
  Loading,
  Modal,
  Select,
  Textarea,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  createProject,
  deleteProject,
  getAgencyProjects,
  updateProject,
  PROJECT_TYPES,
  IMPLEMENTATION_STATUS,
  FUND_SOURCES,
  LOCATIONS,
} from '../../services/projectService';
import { REPORTING_PERIODS, OUTCOMES } from '../../services/indicatorService';
import { formatDate, formatNumber } from '../../utils/format';
import {
  required,
  numeric,
  nonNegative,
  validateForm,
  hasErrors,
  focusFirstError,
} from '../../utils/validate';
import './AccomplishmentsPage.css';

const EMPTY = {
  title: '',
  type: 'Project',
  description: '',
  outcome: '',
  sector: '',
  location: '',
  reportingPeriod: '',
  implementationStatus: 'Ongoing',
  physicalProgress: '',
  fundSource: '',
  allocatedBudget: '',
  fundsUtilised: '',
  beneficiaries: '',
  startDate: '',
  targetCompletion: '',
  remarks: '',
};

/**
 * Accomplishment reports encoded by an agency.
 *
 * This is the agency's own account of what it delivered - programmes,
 * projects and activities, with physical and financial progress. It sits
 * alongside the assigned indicators, which report a figure against a target
 * DEPDev set.
 */
export default function AccomplishmentsPage() {
  useDocumentTitle('Accomplishment reports');

  const { user } = useAuth();
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [notice, setNotice] = useState(null);

  const reports = useAsync(
    () => getAgencyProjects(user.agency),
    [user.agency, version]
  );

  const refresh = () => setVersion((v) => v + 1);
  const records = reports.data || [];

  const handleDelete = async () => {
    await deleteProject(removing.id, user);
    setRemoving(null);
    setNotice({
      variant: 'info',
      title: 'Report deleted',
      message: `${removing.referenceNo} has been removed.`,
    });
    refresh();
  };

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Accomplishment reports</h1>
          <p className="portal-page__lead">
            {user.agency} &middot; Record the programmes, projects and
            activities your agency has delivered, with their physical and
            financial progress. Saving a report sends it to DEPDev Region IX
            for validation.
          </p>
        </div>

        <div className="portal-page__control">
          <button
            type="button"
            className="btn btn--primary btn--md"
            onClick={() => setEditing({ ...EMPTY })}
          >
            <span className="btn__icon" aria-hidden="true">
              <Plus size={16} />
            </span>
            <span className="btn__label">Add a report</span>
          </button>
        </div>
      </div>

      {notice ? (
        <Alert
          variant={notice.variant}
          title={notice.title}
          onDismiss={() => setNotice(null)}
        >
          <p>{notice.message}</p>
        </Alert>
      ) : null}

      {reports.loading ? <Loading label="Loading your reports" /> : null}
      {reports.error ? <ErrorState onRetry={reports.reload} /> : null}

      {reports.data && records.length === 0 ? (
        <EmptyState
          title="No accomplishment reports yet"
          description="Add a report for each programme, project or activity your agency has delivered this reporting period."
          action={
            <button
              type="button"
              className="btn btn--primary btn--md"
              onClick={() => setEditing({ ...EMPTY })}
            >
              <span className="btn__label">Add your first report</span>
            </button>
          }
        />
      ) : null}

      <ul className="report-list">
        {records.map((record) => (
          <li className={`report report--${record.status}`} key={record.id}>
            <div className="report__head">
              <div className="report__identity">
                <p className="report__ref">
                  {record.referenceNo}
                  <Badge status={record.status} />
                  <span className="report__type">{record.type}</span>
                </p>
                <h2 className="report__title">{record.title}</h2>
                <p className="report__meta">
                  {record.location} &middot; {record.reportingPeriod}
                </p>
              </div>

              <div className="btn-group report__actions">
                {record.status !== 'approved' ? (
                  <>
                    <button
                      type="button"
                      className="btn btn--subtle btn--sm"
                      onClick={() => setEditing(record)}
                    >
                      <span className="btn__icon" aria-hidden="true">
                        <Pencil size={14} />
                      </span>
                      <span className="btn__label">Edit</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--subtle btn--sm"
                      onClick={() => setRemoving(record)}
                    >
                      <span className="btn__icon" aria-hidden="true">
                        <Trash2 size={14} />
                      </span>
                      <span className="btn__label">Delete</span>
                    </button>
                  </>
                ) : null}
              </div>
            </div>

            <p className="report__description">{record.description}</p>

            <dl className="report__figures">
              <div>
                <dt>Implementation</dt>
                <dd>{record.implementationStatus}</dd>
              </div>
              <div>
                <dt>Physical progress</dt>
                <dd>
                  <span className="report__progress">
                    <span className="report__progress-track" aria-hidden="true">
                      <span
                        className="report__progress-fill"
                        style={{ width: `${record.physicalProgress}%` }}
                      />
                    </span>
                    {record.physicalProgress}%
                  </span>
                </dd>
              </div>
              <div>
                <dt>Budget allocated</dt>
                <dd>₱{formatNumber(record.allocatedBudget)}</dd>
              </div>
              <div>
                <dt>Funds utilised</dt>
                <dd>₱{formatNumber(record.fundsUtilised)}</dd>
              </div>
              <div>
                <dt>Beneficiaries</dt>
                <dd>{formatNumber(record.beneficiaries)}</dd>
              </div>
              <div>
                <dt>Target completion</dt>
                <dd>{formatDate(record.targetCompletion)}</dd>
              </div>
            </dl>

            {record.status === 'returned' && record.returnReason ? (
              <Alert variant="error" title="Returned for correction">
                <p>{record.returnReason}</p>
                <p className="u-text-sm u-mb-0">
                  Returned by {record.validatedBy}. Edit the report and save it
                  again to resubmit.
                </p>
              </Alert>
            ) : null}

            {record.status === 'approved' ? (
              <p className="report__validated">
                Validated by {record.validatedBy} on{' '}
                {formatDate(record.dateValidated)}.
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <ReportForm
        record={editing}
        user={user}
        onClose={() => setEditing(null)}
        onSaved={(saved, wasNew) => {
          setEditing(null);
          setNotice({
            variant: 'success',
            title: wasNew ? 'Report submitted' : 'Report updated',
            message: `${saved.referenceNo} has been sent to DEPDev Region IX for validation.`,
          });
          refresh();
        }}
      />

      <ConfirmModal
        isOpen={Boolean(removing)}
        onClose={() => setRemoving(null)}
        onConfirm={handleDelete}
        title="Delete this report?"
        description={removing ? `${removing.referenceNo} — ${removing.title}` : ''}
        confirmLabel="Delete report"
      >
        <p>
          This cannot be undone. The report will be removed from your agency's
          records and from the DEPDev validation queue.
        </p>
      </ConfirmModal>
    </div>
  );
}

/** Create and edit form, in a dialog so the list stays in view behind it. */
function ReportForm({ record, user, onClose, onSaved }) {
  const isNew = record && !record.id;
  const [values, setValues] = useState(record || EMPTY);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  // Re-seed the form whenever a different record is opened.
  const [seededFor, setSeededFor] = useState(record?.id || null);
  if (record && seededFor !== (record.id || 'new')) {
    setSeededFor(record.id || 'new');
    setValues(record.id ? record : EMPTY);
    setErrors({});
    setFailure(null);
  }

  if (!record) return null;

  const setField = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);

    const found = validateForm(values, {
      title: (v) => required(v, 'Title'),
      type: (v) => required(v, 'Type'),
      description: (v) => required(v, 'Description'),
      location: (v) => required(v, 'Location'),
      reportingPeriod: (v) => required(v, 'Reporting period'),
      implementationStatus: (v) => required(v, 'Implementation status'),
      physicalProgress: (v) => {
        const base = required(v, 'Physical progress') || numeric(v, 'Physical progress');
        if (base) return base;
        const n = Number(v);
        return n >= 0 && n <= 100 ? null : 'Physical progress must be between 0 and 100.';
      },
      allocatedBudget: (v) => nonNegative(v, 'Budget allocated'),
      fundsUtilised: (v) => {
        const base = nonNegative(v, 'Funds utilised');
        if (base) return base;
        const used = Number(String(v).replace(/,/g, ''));
        const allocated = Number(String(values.allocatedBudget).replace(/,/g, ''));
        if (!v || !values.allocatedBudget) return null;
        return used <= allocated
          ? null
          : 'Funds utilised cannot exceed the budget allocated.';
      },
      beneficiaries: (v) => nonNegative(v, 'Beneficiaries'),
    });

    if (hasErrors(found)) {
      setErrors(found);
      focusFirstError(found, formRef.current);
      return;
    }

    setBusy(true);
    try {
      const saved = record.id
        ? await updateProject(record.id, values, user)
        : await createProject(values, user);
      onSaved(saved, !record.id);
    } catch (error) {
      setFailure(error.message);
      if (error.errors) setErrors(error.errors);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      isOpen={Boolean(record)}
      onClose={onClose}
      size="lg"
      title={isNew ? 'Add an accomplishment report' : 'Edit accomplishment report'}
      description={
        isNew
          ? 'Saving sends this report to DEPDev Region IX for validation.'
          : `${record.referenceNo} — saving resubmits it for validation.`
      }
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
            type="submit"
            form="report-form"
            className="btn btn--primary btn--md"
            disabled={busy}
          >
            <span className="btn__label">
              {busy ? 'Saving…' : 'Save and send for validation'}
            </span>
          </button>
        </div>
      }
    >
      {failure ? (
        <Alert variant="error" title="Could not save this report">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <form id="report-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <Input
          label="Title of the programme, project or activity"
          name="title"
          required
          value={values.title}
          onChange={setField('title')}
          error={errors.title}
        />

        <div className="field-row field-row--2">
          <Select
            label="Type"
            name="type"
            required
            options={PROJECT_TYPES}
            value={values.type}
            onChange={setField('type')}
            error={errors.type}
          />
          <Select
            label="Reporting period"
            name="reportingPeriod"
            required
            placeholder="Select a period"
            options={REPORTING_PERIODS}
            value={values.reportingPeriod}
            onChange={setField('reportingPeriod')}
            error={errors.reportingPeriod}
          />
        </div>

        <Textarea
          label="Description"
          name="description"
          required
          rows={3}
          value={values.description}
          onChange={setField('description')}
          error={errors.description}
          hint="What was delivered, where, and for whom."
        />

        <div className="field-row field-row--2">
          <Select
            label="Location"
            name="location"
            required
            placeholder="Select a location"
            options={LOCATIONS}
            value={values.location}
            onChange={setField('location')}
            error={errors.location}
          />
          <Select
            label="Plan outcome"
            name="outcome"
            placeholder="Select an outcome"
            options={OUTCOMES}
            value={values.outcome}
            onChange={setField('outcome')}
            error={errors.outcome}
          />
        </div>

        <div className="field-row field-row--2">
          <Select
            label="Implementation status"
            name="implementationStatus"
            required
            options={IMPLEMENTATION_STATUS}
            value={values.implementationStatus}
            onChange={setField('implementationStatus')}
            error={errors.implementationStatus}
          />
          <Input
            label="Physical progress (%)"
            name="physicalProgress"
            inputMode="numeric"
            required
            value={values.physicalProgress}
            onChange={setField('physicalProgress')}
            error={errors.physicalProgress}
            hint="A whole number from 0 to 100."
          />
        </div>

        <div className="field-row field-row--2">
          <Select
            label="Source of funds"
            name="fundSource"
            placeholder="Select a fund source"
            options={FUND_SOURCES}
            value={values.fundSource}
            onChange={setField('fundSource')}
            error={errors.fundSource}
          />
          <Input
            label="Beneficiaries"
            name="beneficiaries"
            inputMode="numeric"
            value={values.beneficiaries}
            onChange={setField('beneficiaries')}
            error={errors.beneficiaries}
            hint="Number of persons or households served."
          />
        </div>

        <div className="field-row field-row--2">
          <Input
            label="Budget allocated (PHP)"
            name="allocatedBudget"
            inputMode="numeric"
            value={values.allocatedBudget}
            onChange={setField('allocatedBudget')}
            error={errors.allocatedBudget}
          />
          <Input
            label="Funds utilised (PHP)"
            name="fundsUtilised"
            inputMode="numeric"
            value={values.fundsUtilised}
            onChange={setField('fundsUtilised')}
            error={errors.fundsUtilised}
          />
        </div>

        <div className="field-row field-row--2">
          <Input
            label="Start date"
            name="startDate"
            type="date"
            value={values.startDate}
            onChange={setField('startDate')}
            error={errors.startDate}
          />
          <Input
            label="Target completion"
            name="targetCompletion"
            type="date"
            value={values.targetCompletion}
            onChange={setField('targetCompletion')}
            error={errors.targetCompletion}
          />
        </div>

        <Textarea
          label="Remarks"
          name="remarks"
          rows={3}
          value={values.remarks}
          onChange={setField('remarks')}
          hint="Note any delay, its cause, and the recovery plan. DEPDev will ask for this if it is missing."
        />
      </form>
    </Modal>
  );
}
