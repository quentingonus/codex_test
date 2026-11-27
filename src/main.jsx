import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const api = import.meta.env.VITE_API_ORIGIN ?? 'https://fullstack-api.apps.deploynest.site';

function Demo() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const request = new AbortController();
    fetch(`${api}/api/status`, { signal: AbortSignal.any([request.signal, AbortSignal.timeout(8000)]) })
      .then(async response => {
        if (!response.ok) throw new Error(`The API returned HTTP ${response.status}.`);
        const status = await response.json();
        if (!request.signal.aborted) setResult(status);
      })
      .catch(() => { if (!request.signal.aborted) setError('The API could not be reached. Try again.'); });
    return () => request.abort();
  }, [attempt]);

  function refresh() { setError(''); setResult(null); setAttempt(value => value + 1); }

  return <main className="demo">
    <header><span>DeployNest</span><h1>Full-stack demo</h1></header>
    <section className="check" aria-labelledby="api-state">
      <div className="check-head"><h2 id="api-state">API connection</h2><button onClick={refresh}>Check again</button></div>
      {error ? <p role="alert" className="error">{error}</p> : result ? <div role="status">
        <p className="ready">Connected</p>
        <dl><div><dt>Service</dt><dd>{result.service}</dd></div>
          <div><dt>Runtime secret</dt><dd>{result.runtimeSecretConfigured ? 'Configured' : 'Missing'}</dd></div></dl>
      </div> : <p role="status">Checking the API…</p>}
      <p className="endpoint"><a href={`${api}/api/status`} target="_blank" rel="noreferrer">Open API response</a></p>
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<Demo />);
