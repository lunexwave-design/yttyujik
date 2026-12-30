import React from 'react';

export default function App() {
  return (
    <main className="page">
      <section className="card">
        <div className="mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="44" height="44">
            <rect width="64" height="64" rx="16" fill="#13261f" />
            <path
              d="M32 50V28c0-8 6-14 16-14 0 12-5 20-16 24"
              fill="none"
              stroke="#e5a33a"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M32 36c-9-1-16-7-16-16 10 0 16 6 16 16Z"
              fill="#8fd18a"
            />
          </svg>
        </div>

        <h1>CropCycle AI</h1>
        <p className="lead">
          See crop disease early, warn villages, route residue safely, and turn
          crop residue into income.
        </p>

        <div className="notice">
          <h2>Source files missing from import</h2>
          <p>
            The imported repository only contained root configuration files (
            <code>index.html</code>, <code>package.json</code>,{' '}
            <code>vite.config.js</code>, <code>.env.example</code>,{' '}
            <code>README.md</code>, and <code>.gitignore</code>). The{' '}
            <code>src/</code> directory and{' '}
            <code>public/manifest.webmanifest</code> were not present in the
            import.
          </p>
          <p>
            This minimal shell was created so the project builds and runs on
            port 3000 with the existing <code>/api-proxy</code> configuration
            preserved. Upload or re-import the <code>src/</code> folder from
            your repository to restore the original pages and components, or ask
            to rebuild them here.
          </p>
        </div>
      </section>
    </main>
  );
}
