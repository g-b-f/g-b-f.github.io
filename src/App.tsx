import './App.css'
import { Suspense } from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router';

import routes from './modules/Navigation.tsx'

export default function App() {
  return (
    <HashRouter>
      <nav className="nav-container" aria-label="Main">
        {routes.map(({ path, label, direct }) => direct ? (
          <a key={path} href={path} className="nav-button">{label}</a>
        ) : (
          <NavLink key={path} to={path} className="nav-button">{label}</NavLink>
        ))}
      </nav>

      <main>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            {routes.map((route) => {
              if (!route.component) {
                if (route.direct) return null;
                throw new Error(`Route ${route.label} is not direct, but also does not have a component defined.`);
              }
              const Component = route.component;
              return (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<Component />}
                />
              );
            })}
            <Route path="*" element={<h1>Page Not Found</h1>} />
          </Routes>
        </Suspense>
      </main>
    </HashRouter>
  );
}