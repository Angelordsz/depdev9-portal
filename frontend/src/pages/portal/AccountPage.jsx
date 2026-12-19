import { useRef, useState } from 'react';
import { Building2, ImageUp, KeyRound, Trash2 } from 'lucide-react';
import { Alert, Input, Select, Tabs } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  changePassword,
  removeLogo,
  saveLogo,
  updateAccount,
  LOGO_TYPES,
} from '../../services/accountService';
import { LOCATIONS } from '../../services/projectService';
import { formatDate, initials } from '../../utils/format';
import {
  email as validateEmail,
  required,
  telephone,
  validateForm,
  hasErrors,
  focusFirstError,
} from '../../utils/validate';
import './AccountPage.css';

/**
 * The signed-in agency's own account.
 *
 * Accounts belong to agencies, not to individuals, so this page maintains
 * the agency's official contact details and its logo. The agency name,
 * sign-in address, role and status decide what the account may do and whose
 * data it touches, so they are read-only here and changed by the DEPDev
 * administrator.
 */
export default function AccountPage() {
  useDocumentTitle('Agency account');

  const { user, refreshAccount } = useAuth();

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Agency account</h1>
          <p className="portal-page__lead">
            Keep your agency's official contact details up to date so DEPDev
            Region IX can reach the right office about the records submitted
            under this account.
          </p>
        </div>
      </div>

      <div className="account">
        <aside className="account__identity">
          {user.logo ? (
            <img className="account__logo" src={user.logo} alt="" />
          ) : (
            <span className="account__avatar" aria-hidden="true">
              {initials(user.agency)}
            </span>
          )}

          <p className="account__name">{user.agency}</p>
          <p className="account__full">{user.agencyFull}</p>
          <p className="account__role">{user.role}</p>

          <dl className="account__fixed">
            <dt>Sign-in address</dt>
            <dd>{user.email}</dd>
            <dt>Agency type</dt>
            <dd>{user.type}</dd>
            <dt>Account status</dt>
            <dd>{user.status}</dd>
            <dt>Last sign-in</dt>
            <dd>{formatDate(user.lastLogin)}</dd>
          </dl>

          <p className="account__note">
            The agency name, sign-in address, type and role are set by the
            DEPDev administrator. Contact the regional office if any of them
            is wrong.
          </p>
        </aside>

        <div className="account__panels">
          <Tabs
            tabs={[
              {
                id: 'contact',
                label: 'Contact details',
                content: <ContactForm user={user} onSaved={refreshAccount} />,
              },
              {
                id: 'logo',
                label: 'Agency logo',
                content: <LogoPanel user={user} onSaved={refreshAccount} />,
              },
              {
                id: 'password',
                label: 'Password',
                content: <PasswordForm user={user} />,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ Contact details */

function ContactForm({ user, onSaved }) {
  const [values, setValues] = useState({
    contactEmail: user.contactEmail || '',
    telephone: user.telephone || '',
    mobile: user.mobile || '',
    officeAddress: user.officeAddress || '',
    location: user.location || '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setDone(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);

    const found = validateForm(values, {
      contactEmail: (v) =>
        required(v, 'Agency email address') || validateEmail(v, 'Agency email address'),
      telephone: (v) => telephone(v, 'Office telephone'),
      mobile: (v) => telephone(v, 'Mobile number'),
      officeAddress: (v) => required(v, 'Office address'),
      location: (v) => required(v, 'Location'),
    });

    if (hasErrors(found)) {
      setErrors(found);
      focusFirstError(found, formRef.current);
      return;
    }

    setBusy(true);
    try {
      const updated = await updateAccount(user.id, values);
      onSaved(updated);
      setDone(true);
    } catch (error) {
      setFailure(error.message);
      if (error.errors) setErrors(error.errors);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <h2 className="account__heading">
        <Building2 size={18} aria-hidden="true" />
        Agency contact details
      </h2>

      <p className="account__intro">
        These are published to DEPDev Region IX only. They are not shown on
        the public side of this portal.
      </p>

      {done ? (
        <Alert variant="success" title="Contact details saved">
          <p>Your agency's contact details have been updated.</p>
        </Alert>
      ) : null}

      {failure ? (
        <Alert variant="error" title="Could not save the details">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <Input
        label="Agency email address for enquiries"
        name="contactEmail"
        type="email"
        required
        value={values.contactEmail}
        onChange={setField('contactEmail')}
        error={errors.contactEmail}
        hint="Use an official agency mailbox that is monitored, not a personal address."
      />

      <div className="field-row field-row--2">
        <Input
          label="Office telephone"
          name="telephone"
          type="tel"
          value={values.telephone}
          onChange={setField('telephone')}
          error={errors.telephone}
          hint="Include the area code, for example (062) 991-1002."
        />
        <Input
          label="Mobile number"
          name="mobile"
          type="tel"
          value={values.mobile}
          onChange={setField('mobile')}
          error={errors.mobile}
          hint="For example 0917 123 4567."
        />
      </div>

      <Input
        label="Office address"
        name="officeAddress"
        required
        value={values.officeAddress}
        onChange={setField('officeAddress')}
        error={errors.officeAddress}
        hint="Building, street and barangay."
      />

      <Select
        label="City or province"
        name="location"
        required
        placeholder="Select a location"
        options={LOCATIONS}
        value={values.location}
        onChange={setField('location')}
        error={errors.location}
        fieldClassName="field--md"
      />

      <div className="btn-group">
        <button type="submit" className="btn btn--primary btn--md" disabled={busy}>
          <span className="btn__label">
            {busy ? 'Saving…' : 'Save contact details'}
          </span>
        </button>
      </div>
    </form>
  );
}

/* ----------------------------------------------------------------- Logo */

function LogoPanel({ user, onSaved }) {
  const [failure, setFailure] = useState(null);
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    // Clear the input so selecting the same file twice still fires a change.
    event.target.value = '';
    if (!file) return;

    setFailure(null);
    setDone(null);
    setBusy(true);

    try {
      const updated = await saveLogo(user.id, file);
      onSaved(updated);
      setDone('Your agency logo has been uploaded.');
    } catch (error) {
      setFailure(error.message);
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    setBusy(true);
    try {
      const updated = await removeLogo(user.id);
      onSaved(updated);
      setDone('The logo has been removed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h2 className="account__heading">
        <ImageUp size={18} aria-hidden="true" />
        Agency logo
      </h2>

      <p className="account__intro">
        Your official agency logo or seal appears beside records submitted
        under this account, so DEPDev can identify them at a glance. Upload
        the official mark only.
      </p>

      {done ? (
        <Alert variant="success" title="Logo updated">
          <p>{done}</p>
        </Alert>
      ) : null}

      {failure ? (
        <Alert variant="error" title="Could not upload the logo">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <div className="logo-panel">
        <div className="logo-panel__preview">
          {user.logo ? (
            <img src={user.logo} alt={`Current logo of ${user.agency}`} />
          ) : (
            <p className="logo-panel__empty">No logo uploaded</p>
          )}
        </div>

        <div className="logo-panel__controls">
          {/* The file input is the real control; the button triggers it so
              the styling stays consistent with the rest of the portal. */}
          <input
            ref={inputRef}
            id="agency-logo"
            className="u-visually-hidden"
            type="file"
            accept={LOGO_TYPES.join(',')}
            onChange={handleFile}
          />
          <label className="btn btn--primary btn--md" htmlFor="agency-logo">
            <span className="btn__icon" aria-hidden="true">
              <ImageUp size={16} />
            </span>
            <span className="btn__label">
              {busy ? 'Uploading…' : user.logo ? 'Replace logo' : 'Upload logo'}
            </span>
          </label>

          {user.logo ? (
            <button
              type="button"
              className="btn btn--subtle btn--md"
              onClick={handleRemove}
              disabled={busy}
            >
              <span className="btn__icon" aria-hidden="true">
                <Trash2 size={16} />
              </span>
              <span className="btn__label">Remove logo</span>
            </button>
          ) : null}

          <p className="logo-panel__hint">
            PNG, JPG, SVG or WebP, 512 KB or smaller. A square image with a
            transparent background works best.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Password */

function PasswordForm({ user }) {
  const [values, setValues] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setDone(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);
    setBusy(true);

    try {
      await changePassword(user.id, values);
      setValues({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setDone(true);
    } catch (error) {
      setFailure(error.message);
      if (error.errors) {
        setErrors(error.errors);
        focusFirstError(error.errors, formRef.current);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <h2 className="account__heading">
        <KeyRound size={18} aria-hidden="true" />
        Change the account password
      </h2>

      <p className="account__intro">
        This password is shared by everyone at your agency who uses this
        account. Change it whenever a member of staff who knew it leaves the
        office.
      </p>

      {done ? (
        <Alert variant="success" title="Password changed">
          <p>The password has been updated. Use it the next time you sign in.</p>
        </Alert>
      ) : null}

      {failure ? (
        <Alert variant="error" title="Could not change the password">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <Input
        label="Current password"
        name="currentPassword"
        type="password"
        autoComplete="current-password"
        required
        value={values.currentPassword}
        onChange={setField('currentPassword')}
        error={errors.currentPassword}
      />

      <Input
        label="New password"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        required
        value={values.newPassword}
        onChange={setField('newPassword')}
        error={errors.newPassword}
        hint="At least 10 characters. A short phrase is easier to remember and harder to guess than a short complicated word."
      />

      <Input
        label="Confirm new password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        value={values.confirmPassword}
        onChange={setField('confirmPassword')}
        error={errors.confirmPassword}
      />

      <div className="btn-group">
        <button type="submit" className="btn btn--primary btn--md" disabled={busy}>
          <span className="btn__label">
            {busy ? 'Changing…' : 'Change password'}
          </span>
        </button>
      </div>
    </form>
  );
}
