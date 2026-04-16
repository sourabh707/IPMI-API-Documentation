import { useState } from 'react';
import { SANDBOX_URL, PROD_URL } from '../data/apis';

const MASTER_DATA_TYPES = [
  'insuranceCompany',
  'currency',
  'relation',
  'claimType',
  'policyCategory',
];

function jsonHighlight(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"([^"]+)"(\s*:)/g, '<span class="text-sky-300">"$1"</span>$2')
    .replace(/:\s*"([^"]*)"/g, ': <span class="text-emerald-400">"$1"</span>')
    .replace(/:\s*(\d+\.?\d*)/g, ': <span class="text-amber-300">$1</span>')
    .replace(/:\s*(true|false|null)/g, ': <span class="text-orange-400">$1</span>');
}

export default function Playground({ api, env, authToken, authApiKey }) {
  const defaultBody = api.exampleRequest
    ? JSON.stringify(api.exampleRequest, null, 2)
    : '';

  const [body, setBody] = useState(defaultBody);
  const [pathType, setPathType] = useState('insuranceCompany');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [parseErr, setParseErr] = useState('');

  const base = env === 'production' ? PROD_URL : SANDBOX_URL;
  const resolvedPath = api.path.replace('{type}', pathType);
  const fullUrl = base + resolvedPath;

  const hasAuth = Boolean(authToken && authApiKey);

  const handleBodyChange = (val) => {
    setBody(val);
    try {
      JSON.parse(val);
      setParseErr('');
    } catch {
      setParseErr('Invalid JSON');
    }
  };

  const handleSend = async () => {
    if (parseErr) return;
    setLoading(true);
    setResponse(null);

    try {
      const opts = {
        method: api.method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken || 'YOUR_BEARER_TOKEN'}`,
          'x-api-key': authApiKey || 'YOUR_API_KEY',
        },
      };
      if (api.method !== 'GET' && body) {
        opts.body = body;
      }
      const res = await fetch(fullUrl, opts);
      const data = await res.json();
      setResponse({ status: res.status, ok: res.ok, data });
    } catch {
      // Network error or CORS — fall back to mock
      await new Promise((r) => setTimeout(r, 600));
      setResponse({ status: 200, ok: true, data: api.exampleResponse, mock: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">

      {/* URL bar */}
      <div className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg border border-slate-700">
        <span className={`text-xs font-semibold font-mono shrink-0 ${
          api.method === 'GET'   ? 'text-sky-400'
          : api.method === 'POST' ? 'text-emerald-400'
          : api.method === 'PUT'  ? 'text-amber-400'
          : 'text-slate-300'
        }`}>
          {api.method}
        </span>
        <span className="text-xs font-mono text-slate-400 truncate">
          <span className="text-slate-600">{base}</span>
          <span className="text-slate-300">{resolvedPath}</span>
        </span>
      </div>

      {/* Auth warning if no credentials */}
      {!hasAuth && (
        <div className="flex items-start gap-2 px-3 py-2 bg-amber-900/20 border border-amber-800/40 rounded-lg">
          <svg className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="text-xs text-amber-400">
            No credentials set — request will use placeholder values and likely return a simulated response.
          </p>
        </div>
      )}

      {/* Path params for master-data {type} */}
      {api.pathParams?.length > 0 && (
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1.5">
            Path Parameter
          </label>
          <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2">
            <span className="text-xs font-mono text-slate-500 shrink-0">{'{type}'}</span>
            <span className="text-slate-700 text-xs shrink-0">=</span>
            <select
              value={pathType}
              onChange={(e) => setPathType(e.target.value)}
              className="flex-1 text-xs font-mono bg-transparent text-slate-200 focus:outline-none"
            >
              {MASTER_DATA_TYPES.map((t) => (
                <option key={t} value={t} className="bg-slate-900">{t}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Request body */}
      {api.method !== 'GET' && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
              Request Body
            </label>
            {parseErr && <span className="text-xs text-red-400">{parseErr}</span>}
          </div>
          <textarea
            value={body}
            onChange={(e) => handleBodyChange(e.target.value)}
            rows={10}
            className={`w-full font-mono text-xs bg-slate-800 text-slate-200 rounded-lg border p-3 resize-y focus:outline-none focus:ring-1 leading-relaxed ${
              parseErr
                ? 'border-red-500 focus:ring-red-500'
                : 'border-slate-700 focus:ring-blue-500'
            }`}
            spellCheck={false}
          />
        </div>
      )}

      {/* Send button */}
      <button
        onClick={handleSend}
        disabled={loading || !!parseErr}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending…
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Send Request
          </>
        )}
      </button>

      {/* Response */}
      {response && (
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
              response.ok
                ? 'bg-emerald-900/50 text-emerald-400'
                : 'bg-red-900/50 text-red-400'
            }`}>
              {response.status} {response.ok ? 'OK' : 'Error'}
            </span>
            {response.mock && (
              <span className="text-xs text-slate-500 italic">simulated response</span>
            )}
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800 overflow-hidden">
            <pre className="p-3 text-xs font-mono text-slate-300 overflow-x-auto max-h-56 overflow-y-auto leading-relaxed">
              <code dangerouslySetInnerHTML={{
                __html: jsonHighlight(JSON.stringify(response.data, null, 2))
              }} />
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
