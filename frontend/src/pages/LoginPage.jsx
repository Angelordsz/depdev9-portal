import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { Alert, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { landingRouteFor } from '../services/authService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { agency } from '../data/agency';
import { email as validateEmail, required, validateForm, hasErrors, focusFirstError } from '../utils/validate';
import './LoginPage.css';

/**
 * Staff sign-in.
 *
 * Only DEPDev personnel and designated agency focal persons have accounts;
 * the public side of this portal needs none. On success the user is
 * returned to whatever protected page they asked for, or to the landing
 * route for their role.
 */
export default function LoginPage() {
  useDocumentTitle('Staff sign-in');

  const { user, signIn, signingIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const formRef = useRef(null);

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null);

  // Someone already signed in has no business on this page.
  if (user) {
    return <Navigate to={landingRouteFor(user)} replace />;
  }

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    // Clear the field's error as soon as it is being corrected.
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFailure(null);

    const found = validateForm(values, {
      email: (value) => required(value, 'Email address') || validateEmail(value),
      password: (value) => required(value, 'Password'),
    });

    if (hasErrors(found)) {
      setErrors(found);
      focusFirstError(found, formRef.current);
      return;
    }

    try {
      const account = await signIn(values);
      const target = location.state?.from || landingRouteFor(account);
      navigate(target, { replace: true });
    } catch (error) {
      setFailure(error.message);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="signin">
          <div className="signin__panel">
            <h1 className="signin__title">
              <LogIn size={22} aria-hidden="true" />
              Staff sign-in
            </h1>
            <p className="signin__intro">
              For DEPDev Region IX and participating agencies. Sign in with
              your agency’s official government account. Development data
              published on this site can be viewed without an account on the{' '}
              <Link to="/development-data">Development Data</Link> page.
            </p>

            {failure ? (
              <Alert variant="error" title="Unable to sign in">
                <p>{failure}</p>
              </Alert>
            ) : null}

            <form
              className="signin__form"
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
            >
              <Input
                label="Email address"
                name="email"
                type="email"
                autoComplete="username"
                required
                value={values.email}
                onChange={setField('email')}
                error={errors.email}
                hint="Use the official agency address your account was issued to."
              />

              <Input
                label="Password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={values.password}
                onChange={setField('password')}
                error={errors.password}
              />

              <button
                type="submit"
                className="btn btn--primary btn--lg btn--full"
                disabled={signingIn}
              >
                <span className="btn__label">
                  {signingIn ? 'Signing in…' : 'Sign in'}
                </span>
              </button>
            </form>

            <p className="signin__help">
              Accounts are issued to agencies by {agency.shortName}. If your
              agency has not been given one, or has lost access, please{' '}
              <Link to="/contact">contact the regional office</Link>.
            </p>
          </div>

          {/* Demonstration only. This block is removed once the Laravel API
              provides real authentication. */}
          <aside className="signin__demo" aria-labelledby="demo-heading">
            <h2 className="signin__demo-heading" id="demo-heading">
              Demonstration accounts
            </h2>
            <p className="signin__demo-note">
              This build runs on local sample data with no backend. Use one of
              the accounts below to review each role.
            </p>
            <dl className="signin__demo-list">
              <dt>DEPDev Administrator</dt>
              <dd>depdev9@depdev.gov.ph</dd>
              <dt>DEPDev Validator</dt>
              <dd>validation.depdev9@depdev.gov.ph</dd>
              <dt>Agency account (DOH IX)</dt>
              <dd>region9@doh.gov.ph</dd>
              <dt>Password for all accounts</dt>
              <dd>depdev2025</dd>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
