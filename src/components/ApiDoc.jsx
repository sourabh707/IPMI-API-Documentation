import { useState } from 'react';
import MethodBadge from './MethodBadge';
import FieldsTable from './FieldsTable';
import CodeSnippet from './CodeSnippet';
import Playground from './Playground';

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

export default function ApiDoc({ api, env, authToken, authApiKey, onAuthChange }) {
  const [rightTab, setRightTab] = useState('code');
  const [showAuth, setShowAuth] = useState(false);
  const [tokenDraft, setTokenDraft] = useState(authToken);
  const [keyDraft, setKeyDraft] = useState(authApiKey);

  const hasAuth = Boolean(authToken && authApiKey);

  const handleSaveAuth = () => {
    onAuthChange(tokenDraft, keyDraft);
    setShowAuth(false);
  };

  const handleCancelAuth = () => {
    setTokenDraft(authToken);
    setKeyDraft(authApiKey);
    setShowAuth(false);
  };

  return (
    <div className="flex min-h-screen">

      {/* ── Left: Documentation ── */}
      <div className="flex-1 min-w-0 px-8 py-8">

        {/* Endpoint header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <MethodBadge method={api.method} />
            <code className="text-base font-mono font-semibold text-gray-800">{api.path}</code>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{api.title}</h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">{api.description}</p>
        </div>

        {/* Path parameters */}
        {api.pathParams?.length > 0 && (
          <section className="mb-8">
            <FieldsTable fields={api.pathParams} title="Path Parameters" />
          </section>
        )}

        {/* Master data types */}
        {api.masterDataTypes && (
          <section className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Supported Types</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {api.masterDataTypes.map((t) => (
                <div key={t.value} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <code className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                      {t.value}
                    </code>
                    <span className="text-xs font-medium text-gray-700">{t.label}</span>
                  </div>
                  <p className="text-xs text-gray-500">{t.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Request body */}
        {api.requestFields?.length > 0 && (
          <section className="mb-8">
            <FieldsTable fields={api.requestFields} title="Request Body" />
          </section>
        )}

        {/* Validation rules */}
        {api.validationRules?.length > 0 && (
          <section className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Validation Rules</h3>
            <ul className="space-y-2">
              {api.validationRules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {rule}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Response */}
        <section className="mb-12">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Response</h3>

          <div className="rounded-xl overflow-hidden border border-gray-200 mb-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">200 OK</span>
              <span className="text-xs text-gray-400">application/json</span>
            </div>
            <pre className="p-4 bg-slate-900 text-xs font-mono overflow-x-auto leading-relaxed max-h-64">
              <code dangerouslySetInnerHTML={{
                __html: jsonHighlight(JSON.stringify(api.exampleResponse, null, 2))
              }} />
            </pre>
          </div>

          <div className="rounded-xl overflow-hidden border border-gray-200">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
              <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded">4xx Error</span>
              <span className="text-xs text-gray-400">application/json</span>
            </div>
            <pre className="p-4 bg-slate-900 text-xs font-mono overflow-x-auto leading-relaxed">
              <code dangerouslySetInnerHTML={{
                __html: jsonHighlight(JSON.stringify({
                  isSuccess: false,
                  errorType: 'ValidationError',
                  errorCode: 'INVALID_INPUT',
                  message: 'Validation failed for one or more fields',
                }, null, 2))
              }} />
            </pre>
          </div>
        </section>
      </div>

      {/* ── Right: Auth + Code / Playground ── */}
      <div className="w-[420px] shrink-0 bg-slate-950 border-l border-slate-800 sticky top-0 h-screen overflow-y-auto flex flex-col">

        {/* Auth config bar */}
        <div className="px-4 pt-3 pb-3 border-b border-slate-800 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${hasAuth ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span className="text-xs text-slate-400">
                {hasAuth ? 'Credentials configured' : 'No credentials — using placeholders'}
              </span>
            </div>
            <button
              onClick={() => (showAuth ? handleCancelAuth() : setShowAuth(true))}
              className="text-xs text-slate-500 hover:text-slate-200 transition-colors underline underline-offset-2"
            >
              {showAuth ? 'Cancel' : 'Configure'}
            </button>
          </div>

          {showAuth && (
            <div className="mt-3 space-y-2">
              <div>
                <label className="text-xs text-slate-500 block mb-1">Bearer Token</label>
                <input
                  type="password"
                  value={tokenDraft}
                  onChange={(e) => setTokenDraft(e.target.value)}
                  placeholder="eyJhbGciOiJSUzI1NiJ9..."
                  className="w-full text-xs font-mono bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 block mb-1">API Key</label>
                <input
                  type="password"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder="ma_live_sk_xxxxxxxxxx"
                  className="w-full text-xs font-mono bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleSaveAuth}
                className="w-full py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white transition-colors"
              >
                Save Credentials
              </button>
              {hasAuth && (
                <button
                  onClick={() => { onAuthChange('', ''); setTokenDraft(''); setKeyDraft(''); setShowAuth(false); }}
                  className="w-full py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors"
                >
                  Clear Credentials
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tab bar */}
        <div className="flex items-center gap-1 px-4 pt-3 pb-2.5 shrink-0">
          {[
            { id: 'code', label: 'Code Examples' },
            { id: 'playground', label: 'Try It' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setRightTab(t.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                rightTab === t.id
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel content */}
        <div className="flex-1 overflow-y-auto p-4 pt-1">
          {rightTab === 'code' ? (
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-2 font-medium">Request</p>
                <CodeSnippet api={api} env={env} authToken={authToken} authApiKey={authApiKey} />
              </div>

              {api.exampleRequest && (
                <div>
                  <p className="text-xs text-slate-500 mb-2 font-medium">Example Payload</p>
                  <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                    <div className="px-3 py-2 bg-slate-800 border-b border-slate-700">
                      <span className="text-xs text-slate-400">JSON</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-64 leading-relaxed">
                      <code dangerouslySetInnerHTML={{
                        __html: jsonHighlight(JSON.stringify(api.exampleRequest, null, 2))
                      }} />
                    </pre>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs text-slate-500 mb-2 font-medium">Example Response</p>
                <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                  <div className="px-3 py-2 bg-slate-800 border-b border-slate-700">
                    <span className="text-xs font-semibold text-emerald-400">200 OK</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-40 leading-relaxed">
                    <code dangerouslySetInnerHTML={{
                      __html: jsonHighlight(JSON.stringify(api.exampleResponse, null, 2))
                    }} />
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <Playground api={api} env={env} authToken={authToken} authApiKey={authApiKey} />
          )}
        </div>
      </div>
    </div>
  );
}
