import { useRef, useState } from 'react';
import { KeyRound, Pencil, Plus, Search, UserCheck, UserX } from 'lucide-react';
import {
  Alert,
  Badge,
  ConfirmModal,
  EmptyState,
  ErrorState,
  Input,
  Loading,
  Modal,
  Pagination,
  Select,
  Table,
  SortableHeader,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import useAsync from '../../hooks/useAsync';
import useCollection from '../../hooks/useCollection';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  createAccount,
  deactivateAccount,
  getAccounts,
  reactivateAccount,
  resetAccountPassword,
  updateAccount,
  roles,
  ACCOUNT_TYPES,
} from '../../services/adminService';
import { formatDate } from '../../utils/format';
import {
  email as validateEmail,
  required,
  validateForm,
  hasErrors,
  focusFirstError,
} from '../../utils/validate';
import './AccountsAdminPage.css';

const PAGE_SIZE = 10;

const EMPTY = {
  agency: '',
  agencyFull: '',
  type: 'RLA',
  email: '',
  role: 'Agency Focal Person',
};

/**
 * Agency accounts administration.
 *
 * Administrator only. Accounts are issued here and nowhere else: an agency
 * cannot register itself, which is what keeps the list of who may submit
 * regional data under the regional office's control.
 */
export default function AccountsAdminPage() {
  useDocumentTitle('Agency accounts');

  const { user } = useAuth();
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState(null);
  const [confirming, setConfirming] = useState(null);
  const [resetting, setResetting] = useState(null);
  const [notice, setNotice] = useState(null);
  const [issued, setIssued] = useState(null);

  const accounts = useAsync(() => getAccounts(), [version]);
  const refresh = () => setVersion((v) => v + 1);

  const collection = useCollection(accounts.data || [], {
    searchFields: ['agency', 'agencyFull', 'email'],
    filterFields: { role: 'role', type: 'type', status: 'status' },
    initialSort: { field: 'agency', direction: 'asc' },
    pageSize: PAGE_SIZE,
  });

  const toggleActive = async () => {
    const target = confirming;
    setConfirming(null);

    if (target.status === 'Active') {
      await deactivateAccount(target.id);
      setNotice({
        variant: 'info',
        title: 'Account deactivated',
        message: `${target.agency} can no longer sign in. Records already validated are unaffected.`,
      });
    } else {
      await reactivateAccount(target.id);
      setNotice({
        variant: 'success',
        title: 'Account reactivated',
        message: `${target.agency} can sign in again.`,
      });
    }
    refresh();
  };

  const doReset = async () => {
    const target = resetting;
    setResetting(null);
    const result = await resetAccountPassword(target.id);
    setIssued({ agency: target.agency, password: result.temporaryPassword });
    refresh();
  };

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Agency accounts</h1>
          <p className="portal-page__lead">
            Accounts for participating agencies and for DEPDev Region IX
            personnel. Only an administrator can issue an account; agencies
            cannot register themselves.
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
            <span className="btn__label">Create an account</span>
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

      {/* Shown once. The administrator passes it to the agency directly. */}
      {issued ? (
        <Alert
          variant="warning"
          title="Temporary password issued"
          onDismiss={() => setIssued(null)}
        >
          <p>
            A temporary password has been issued for{' '}
            <strong>{issued.agency}</strong>. Give it to the agency directly,
            not by reply to a public address. It will not be shown again.
          </p>
          <p className="admin__password">{issued.password}</p>
          <p className="u-text-sm u-mb-0">
            The agency should change it on its own account page after signing
            in.
          </p>
        </Alert>
      ) : null}

      {/* -------------------------------------------------------- Filters */}
      <div className="admin-filters">
        <div className="admin-filters__search">
          <label className="filter-bar__label" htmlFor="account-search">
            Search accounts
          </label>
          <div className="search-input">
            <Search className="search-input__icon" size={18} aria-hidden="true" />
            <input
              id="account-search"
              type="search"
              className="control search-input__control"
              placeholder="Agency name or email address"
              value={collection.search}
              onChange={(event) => collection.setSearch(event.target.value)}
            />
          </div>
        </div>

        <Select
          label="Role"
          placeholder="All roles"
          options={roles}
          value={collection.filters.role || ''}
          onChange={(event) => collection.setFilter('role', event.target.value)}
          fieldClassName="u-mb-0"
        />

        <Select
          label="Agency type"
          placeholder="All types"
          options={ACCOUNT_TYPES}
          value={collection.filters.type || ''}
          onChange={(event) => collection.setFilter('type', event.target.value)}
          fieldClassName="u-mb-0"
        />

        <Select
          label="Status"
          placeholder="All statuses"
          options={['Active', 'Inactive']}
          value={collection.filters.status || ''}
          onChange={(event) => collection.setFilter('status', event.target.value)}
          fieldClassName="u-mb-0"
        />
      </div>

      {accounts.loading ? <Loading label="Loading accounts" /> : null}
      {accounts.error ? <ErrorState onRetry={accounts.reload} /> : null}

      {accounts.data && collection.totalItems === 0 ? (
        <EmptyState
          title="No accounts match your search"
          description="Try a different search term, or clear the filters."
          action={
            collection.isFiltered ? (
              <button
                type="button"
                className="btn btn--secondary btn--md"
                onClick={collection.clearAll}
              >
                <span className="btn__label">Clear filters</span>
              </button>
            ) : null
          }
        />
      ) : null}

      {collection.totalItems > 0 ? (
        <>
          <Table caption="Agency and DEPDev accounts, with role, status and last sign-in">
            <thead>
              <tr>
                <SortableHeader
                  label="Agency"
                  field="agency"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                />
                <SortableHeader
                  label="Sign-in address"
                  field="email"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                />
                <SortableHeader
                  label="Role"
                  field="role"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                  width="12rem"
                />
                <th scope="col" className="is-compact">
                  Status
                </th>
                <SortableHeader
                  label="Last sign-in"
                  field="lastLogin"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                  width="10rem"
                />
                <th scope="col" className="is-actions">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {collection.items.map((account) => {
                const isSelf = account.id === user.id;

                return (
                  <tr key={account.id}>
                    <th scope="row">
                      <span className="admin-agency">{account.agency}</span>
                      <span className="admin-agency__full">
                        {account.agencyFull}
                      </span>
                      <span className="admin-agency__type">{account.type}</span>
                    </th>
                    <td className="admin-email">{account.email}</td>
                    <td>{account.role}</td>
                    <td className="is-compact">
                      <Badge status={account.status.toLowerCase()} />
                    </td>
                    <td className="is-compact">
                      {account.lastLogin ? formatDate(account.lastLogin) : 'Never'}
                    </td>
                    <td className="is-actions">
                      <div className="table__actions">
                        <button
                          type="button"
                          className="btn btn--link"
                          onClick={() => setEditing(account)}
                        >
                          <span className="btn__icon" aria-hidden="true">
                            <Pencil size={14} />
                          </span>
                          <span className="btn__label">
                            Edit
                            <span className="u-visually-hidden">
                              {' '}
                              {account.agency}
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          className="btn btn--link"
                          onClick={() => setResetting(account)}
                        >
                          <span className="btn__icon" aria-hidden="true">
                            <KeyRound size={14} />
                          </span>
                          <span className="btn__label">
                            Reset password
                            <span className="u-visually-hidden">
                              {' '}
                              for {account.agency}
                            </span>
                          </span>
                        </button>

                        {/* An administrator must not be able to lock
                            themselves out of the portal. */}
                        {!isSelf ? (
                          <button
                            type="button"
                            className="btn btn--link"
                            onClick={() => setConfirming(account)}
                          >
                            <span className="btn__icon" aria-hidden="true">
                              {account.status === 'Active' ? (
                                <UserX size={14} />
                              ) : (
                                <UserCheck size={14} />
                              )}
                            </span>
                            <span className="btn__label">
                              {account.status === 'Active'
                                ? 'Deactivate'
                                : 'Reactivate'}
                              <span className="u-visually-hidden">
                                {' '}
                                {account.agency}
                              </span>
                            </span>
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>

          <Pagination
            currentPage={collection.page}
            totalPages={collection.totalPages}
            totalItems={collection.totalItems}
            pageSize={PAGE_SIZE}
            onPageChange={collection.setPage}
            label="Accounts"
          />
        </>
      ) : null}

      <AccountForm
        account={editing}
        onClose={() => setEditing(null)}
        onSaved={(saved, wasNew, temporaryPassword) => {
          setEditing(null);
          if (wasNew) {
            setIssued({ agency: saved.agency, password: temporaryPassword });
          }
          setNotice({
            variant: 'success',
            title: wasNew ? 'Account created' : 'Account updated',
            message: `${saved.agency} — ${saved.email}`,
          });
          refresh();
        }}
      />

      <ConfirmModal
        isOpen={Boolean(confirming)}
        onClose={() => setConfirming(null)}
        onConfirm={toggleActive}
        title={
          confirming?.status === 'Active'
            ? 'Deactivate this account?'
            : 'Reactivate this account?'
        }
        description={confirming ? `${confirming.agency} — ${confirming.email}` : ''}
        confirmLabel={
          confirming?.status === 'Active' ? 'Deactivate' : 'Reactivate'
        }
        variant={confirming?.status === 'Active' ? 'danger' : 'primary'}
      >
        <p>
          {confirming?.status === 'Active'
            ? 'The agency will no longer be able to sign in or encode records. Records it has already submitted are not affected, and its name stays on validated records.'
            : 'The agency will be able to sign in and encode records again.'}
        </p>
      </ConfirmModal>

      <ConfirmModal
        isOpen={Boolean(resetting)}
        onClose={() => setResetting(null)}
        onConfirm={doReset}
        title="Issue a temporary password?"
        description={resetting ? `${resetting.agency} — ${resetting.email}` : ''}
        confirmLabel="Issue temporary password"
      >
        <p>
          The current password stops working immediately. The new one is shown
          once, and you must pass it to the agency directly.
        </p>
      </ConfirmModal>
    </div>
  );
}

/** Create and edit form. */
function AccountForm({ account, onClose, onSaved }) {
  const isNew = account && !account.id;
  const [values, setValues] = useState(account || EMPTY);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  // Re-seed whenever a different account is opened.
  const [seededFor, setSeededFor] = useState(null);
  if (account && seededFor !== (account.id || 'new')) {
    setSeededFor(account.id || 'new');
    setValues(account.id ? account : EMPTY);
    setErrors({});
    setFailure(null);
  }

  if (!account) return null;

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);

    const found = validateForm(values, {
      agency: (v) => required(v, 'Agency short name'),
      agencyFull: (v) => required(v, 'Full agency name'),
      type: (v) => required(v, 'Agency type'),
      email: (v) => required(v, 'Sign-in address') || validateEmail(v),
      role: (v) => required(v, 'Role'),
    });

    if (hasErrors(found)) {
      setErrors(found);
      focusFirstError(found, formRef.current);
      return;
    }

    setBusy(true);
    try {
      if (account.id) {
        const saved = await updateAccount(account.id, values);
        onSaved(saved, false);
      } else {
        const saved = await createAccount(values);
        // The mock issues a known starting password; the agency changes it.
        onSaved(saved, true, 'depdev2025');
      }
    } catch (error) {
      setFailure(error.message);
      if (error.errors) setErrors(error.errors);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      isOpen={Boolean(account)}
      onClose={onClose}
      title={isNew ? 'Create an agency account' : 'Edit account'}
      description={
        isNew
          ? 'The agency signs in with the address you set here.'
          : account.agency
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
            form="account-form"
            className="btn btn--primary btn--md"
            disabled={busy}
          >
            <span className="btn__label">
              {busy ? 'Saving…' : isNew ? 'Create account' : 'Save changes'}
            </span>
          </button>
        </div>
      }
    >
      {failure ? (
        <Alert variant="error" title="Could not save the account">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <form id="account-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="field-row field-row--2">
          <Input
            label="Agency short name"
            name="agency"
            required
            value={values.agency}
            onChange={setField('agency')}
            error={errors.agency}
            hint="As it appears on records, for example DOH IX."
          />
          <Select
            label="Agency type"
            name="type"
            required
            options={ACCOUNT_TYPES}
            value={values.type}
            onChange={setField('type')}
            error={errors.type}
          />
        </div>

        <Input
          label="Full agency name"
          name="agencyFull"
          required
          value={values.agencyFull}
          onChange={setField('agencyFull')}
          error={errors.agencyFull}
          hint="For example Department of Health Region IX."
        />

        <Input
          label="Sign-in address"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={setField('email')}
          error={errors.email}
          hint="Use the agency's official government address, not a personal mailbox."
        />

        <Select
          label="Role"
          name="role"
          required
          options={roles}
          value={values.role}
          onChange={setField('role')}
          error={errors.role}
          hint="Agency Focal Person encodes records. DEPDev Validator reviews them. Administrator also manages accounts."
        />

        {isNew ? (
          <Alert variant="info" title="Starting password">
            <p className="u-mb-0">
              A starting password is issued when the account is created and
              shown to you once. Pass it to the agency directly; they change
              it on their own account page after signing in.
            </p>
          </Alert>
        ) : null}
      </form>
    </Modal>
  );
}
