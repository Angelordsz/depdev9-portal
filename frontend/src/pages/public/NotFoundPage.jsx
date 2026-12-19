import { Link } from 'react-router-dom';
import { publicNav } from '../../data/navigation';
import useDocumentTitle from '../../hooks/useDocumentTitle';

/**
 * 404. States plainly what happened, then offers the routes people
 * actually want rather than dropping them back on the home page.
 */
export default function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <div className="page">
      <div className="container container--narrow">
        <div className="panel">
          <p className="page__meta">Error 404</p>
          <h1 className="page__title">This page could not be found</h1>
          <p className="page__lead">
            The page you requested does not exist, or it may have been moved or
            removed. Please check the web address, or use one of the links
            below.
          </p>

          <h2>Main sections of this site</h2>
          <ul>
            {publicNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>

          <p>
            If you followed a link on this site to get here, please{' '}
            <Link to="/contact">let us know</Link> so we can correct it.
          </p>
        </div>
      </div>
    </div>
  );
}
