import { useState } from 'react';
import { API_DEFINITIONS } from '../data/apis';
import MethodBadge from '../components/MethodBadge';

// ── Hardcoded admin credentials ──────────────────────────────────────────────
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'Mediassist@123';

const REQUIRED_FIELDS = ['id', 'method', 'path', 'title', 'category'];
const VALID_METHODS    = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

function validateApiJson(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: 'Invalid JSON — check for missing commas, quotes, or brackets.' };
  }

  for (const field of REQUIRED_FIELDS) {
    if (!parsed[field]) {
      return { ok: false, error: `Missing required field: "${field}"` };
    }
  }

  if (!VALID_METHODS.includes(parsed.method.toUpperCase())) {
    return { ok: false, error: `"method" must be one of: ${VALID_METHODS.join(', ')}` };
  }

  if (!parsed.path.startsWith('/')) {
    return { ok: false, error: '"path" must start with /' };
  }

  if (API_DEFINITIONS[parsed.id]) {
    return { ok: false, error: `ID "${parsed.id}" is already used by a built-in API. Choose a different id.` };
  }

  // Normalise
  parsed.method = parsed.method.toUpperCase();
  if (!parsed.requestFields)   parsed.requestFields   = [];
  if (!parsed.validationRules) parsed.validationRules = [];
  if (!parsed.exampleResponse) parsed.exampleResponse = { isSuccess: true, errorType: 'None' };

  return { ok: true, parsed };
}

// ── Login form ────────────────────────────────────────────────────────────────
function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      onLogin();
    } else {
      setError('Incorrect username or password.');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm">
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold text-gray-900">Admin Portal</h1>
            <p className="text-xs text-gray-400 mt-0.5">Mediassist IPMI API Docs</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                placeholder="admin"
                autoComplete="username"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••••••"
                autoComplete="current-password"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-lg">
                <svg className="w-3.5 h-3.5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd" />
                </svg>
                <span className="text-xs text-red-600">{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ── Admin panel ───────────────────────────────────────────────────────────────
function AdminPanel({ customApis, onAddApi, onDeleteApi, onLogout, onBack }) {
  const [jsonInput, setJsonInput]     = useState('');
  const [inputError, setInputError]   = useState('');
  const [successMsg, setSuccessMsg]   = useState('');
  const [showSample, setShowSample]   = useState(false);

  const customList   = Object.values(customApis);
  const builtinList  = Object.values(API_DEFINITIONS);

  const handleAdd = () => {
    setInputError('');
    setSuccessMsg('');
    const { ok, error, parsed } = validateApiJson(jsonInput);
    if (!ok) { setInputError(error); return; }

    // Check if id already exists in custom apis too
    if (customApis[parsed.id]) {
      setInputError(`ID "${parsed.id}" already exists in custom APIs.`);
      return;
    }

    onAddApi(parsed);
    setJsonInput('');
    setSuccessMsg(`"${parsed.title}" added successfully.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const sampleJson = JSON.stringify({
    id: 'claim-create',
    method: 'POST',
    path: '/claim/create',
    title: 'Create Claim',
    description: 'Submit a new insurance claim for an enrolled member.',
    category: 'Claims',
    requestFields: [
      { field: 'memberPolId', type: 'integer', required: true,  description: 'Member policy ID', example: 616562 },
      { field: 'claimDate',   type: 'string',  required: true,  description: 'Date of claim (YYYY-MM-DD)', example: '2024-03-15' },
      { field: 'amount',      type: 'number',  required: true,  description: 'Claim amount', example: 15000 },
    ],
    exampleRequest: { memberPolId: 616562, claimDate: '2024-03-15', amount: 15000 },
    exampleResponse: { isSuccess: true, errorType: 'None', claimId: 789012 },
    validationRules: [
      'memberPolId must exist in the system',
      'claimDate must follow YYYY-MM-DD format',
      'amount must be a positive number',
    ],
  }, null, 2);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3.5 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Docs
          </button>
          <span className="text-gray-300">|</span>
          <span className="text-sm font-semibold text-gray-900">Admin Panel</span>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col gap-8">

        {/* Info box */}
        <div className="flex gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-xs text-blue-700 leading-relaxed">
            <p className="font-semibold mb-1">About Bearer Token &amp; API Key</p>
            <p>
              These are the credentials your integration partners use to call the <strong>Mediassist API</strong> — not this portal.
              They are entered by developers in the <em>Configure</em> panel on each API page so the playground can make live requests.
              Partners obtain these from their Mediassist account manager. This portal does not store or manage them centrally.
            </p>
          </div>
        </div>

        {/* Add new API */}
        <section className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-gray-900">Add New API</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Paste a JSON object matching the API definition format. It will appear in the sidebar under <strong>Custom APIs</strong>.
              </p>
            </div>
            <button
              onClick={() => { setShowSample((s) => !s); setJsonInput(showSample ? jsonInput : sampleJson); }}
              className="text-xs text-blue-600 hover:text-blue-800 underline underline-offset-2 shrink-0"
            >
              {showSample ? 'Hide sample' : 'Load sample'}
            </button>
          </div>

          {/* Field reference */}
          <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs font-semibold text-gray-600 mb-2">Required fields</p>
            <div className="flex flex-wrap gap-1.5">
              {REQUIRED_FIELDS.map((f) => (
                <code key={f} className="text-xs font-mono bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-700">
                  {f}
                </code>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Optional: <code className="font-mono">requestFields</code> · <code className="font-mono">exampleRequest</code> ·{' '}
              <code className="font-mono">exampleResponse</code> · <code className="font-mono">validationRules</code> ·{' '}
              <code className="font-mono">pathParams</code>
            </p>
          </div>

          <textarea
            value={jsonInput}
            onChange={(e) => { setJsonInput(e.target.value); setInputError(''); setSuccessMsg(''); }}
            rows={14}
            placeholder={'{\n  "id": "my-api",\n  "method": "POST",\n  "path": "/resource/action",\n  "title": "My API",\n  "category": "My Group",\n  ...\n}'}
            className={`w-full font-mono text-xs bg-gray-50 rounded-lg border p-3 resize-y focus:outline-none focus:ring-2 leading-relaxed ${
              inputError
                ? 'border-red-300 focus:ring-red-200'
                : 'border-gray-200 focus:ring-blue-200 focus:border-blue-400'
            }`}
            spellCheck={false}
          />

          {inputError && (
            <div className="mt-2 flex items-start gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-lg">
              <svg className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd" />
              </svg>
              <span className="text-xs text-red-600">{inputError}</span>
            </div>
          )}

          {successMsg && (
            <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg">
              <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-xs text-emerald-600">{successMsg}</span>
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={!jsonInput.trim()}
            className="mt-3 flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add to Portal
          </button>
        </section>

        {/* Custom APIs list */}
        <section className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-bold text-gray-900 mb-1">
            Custom APIs
            <span className="ml-2 text-xs font-medium text-gray-400">({customList.length})</span>
          </h2>
          <p className="text-xs text-gray-400 mb-4">APIs you've added. These are stored in your browser's local storage.</p>

          {customList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-xs text-gray-500">No custom APIs yet. Add one above.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {customList.map((api) => (
                <div key={api.id} className="flex items-center justify-between py-3 gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MethodBadge method={api.method} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{api.title}</p>
                      <code className="text-xs text-gray-400 font-mono">{api.path}</code>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteApi(api.id)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors shrink-0"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Built-in APIs (read-only reference) */}
        <section className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-bold text-gray-900 mb-1">
            Built-in APIs
            <span className="ml-2 text-xs font-medium text-gray-400">({builtinList.length})</span>
          </h2>
          <p className="text-xs text-gray-400 mb-4">These are defined in <code className="font-mono">src/data/apis.js</code> and cannot be removed from here.</p>
          <div className="divide-y divide-gray-100">
            {builtinList.map((api) => (
              <div key={api.id} className="flex items-center gap-3 py-2.5">
                <MethodBadge method={api.method} />
                <div className="min-w-0">
                  <span className="text-xs font-medium text-gray-700">{api.title}</span>
                  <code className="text-xs text-gray-400 font-mono ml-2">{api.path}</code>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

// ── Entry point ───────────────────────────────────────────────────────────────
export default function AdminPage({ customApis, onAddApi, onDeleteApi, onBack }) {
  const [authed, setAuthed] = useState(() => {
    return sessionStorage.getItem('ma-admin-authed') === 'true';
  });

  const handleLogin = () => {
    sessionStorage.setItem('ma-admin-authed', 'true');
    setAuthed(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('ma-admin-authed');
    setAuthed(false);
    onBack();
  };

  if (!authed) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <AdminPanel
      customApis={customApis}
      onAddApi={onAddApi}
      onDeleteApi={onDeleteApi}
      onLogout={handleLogout}
      onBack={onBack}
    />
  );
}
