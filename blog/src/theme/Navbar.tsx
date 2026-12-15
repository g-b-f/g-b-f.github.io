import React from 'react';
import Link from '@docusaurus/Link';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { siteNavigation } from '../../../src/modules/siteNavigation';

export default function Navbar() {
  const isBrowser = useIsBrowser();
  // The standalone blog dev server does not serve the SPA's hash routes.
  const spaOrigin = process.env.NODE_ENV === 'development' && isBrowser && window.location.port === '3000'
    ? `${window.location.protocol}//${window.location.hostname}:5173`
    : '';

  return (
    <nav className="navbar nav-container" aria-label="Main">
      {siteNavigation.map(({ path, label, direct }) => direct ? (
        <Link key={path} to={path} className="nav-button" aria-current="true">{label}</Link>
      ) : (
        <a key={path} href={`${spaOrigin}${path === '/' ? '/' : `/#${path}`}`} className="nav-button">
          {label}
        </a>
      ))}
    </nav>
  );
}
