function HeaderRow({ name, value, required, description }) {
  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="px-4 py-3 align-top">
        <code className="text-xs font-mono font-semibold text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded">{name}</code>
      </td>
      <td className="px-4 py-3 align-top">
        <code className="text-xs font-mono text-gray-600">{value}</code>
      </td>
      <td className="px-4 py-3 align-top">
        {required ? (
          <span className="text-xs font-medium text-red-600 bg-red-50 px-1.5 py-0.5 rounded">required</span>
        ) : (
          <span className="text-xs text-gray-400">optional</span>
        )}
      </td>
      <td className="px-4 py-3 align-top text-xs text-gray-500">{description}</td>
    </tr>
  );
}

export default function AuthenticationPage() {
  return (
    <div className="px-8 py-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          All API requests require two authentication credentials — a Bearer Token and an API Key — passed as HTTP headers.
        </p>
      </div>

      {/* How it works */}
      <section className="mb-8">
        <h2 className="text-base font-bold text-gray-800 mb-4">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-white border border-gray-200 rounded-xl">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800 mb-1">Bearer Token</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              A short-lived JWT or opaque token that identifies your session. Pass it in the{' '}
              <code className="font-mono bg-gray-100 px-1 rounded">Authorization</code> header
              as <code className="font-mono bg-gray-100 px-1 rounded">Bearer &lt;token&gt;</code>.
            </p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-xl">
            <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800 mb-1">API Key</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              A long-lived static key tied to your partner account. Pass it in the{' '}
              <code className="font-mono bg-gray-100 px-1 rounded">x-api-key</code> header.
              Keep this secret — do not expose it in client-side code.
            </p>
          </div>
        </div>
      </section>

      {/* Headers reference */}
      <section className="mb-8">
        <h2 className="text-base font-bold text-gray-800 mb-4">Required Headers</h2>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-44">Header</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-36">Value</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-20">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Notes</th>
              </tr>
            </thead>
            <tbody>
              <HeaderRow name="Authorization"   value="Bearer <token>"       required description="Your partner bearer token. Rotated periodically — contact support if expired." />
              <HeaderRow name="x-api-key"       value="<api-key>"            required description="Static API key tied to your partner account." />
              <HeaderRow name="Content-Type"    value="application/json"     required description="Must be set for all POST and PUT requests with a JSON body." />
              <HeaderRow name="x-request-id"   value="<uuid>"               description="Optional. A unique ID per request for tracing and debugging." />
            </tbody>
          </table>
        </div>
      </section>

      {/* Example */}
      <section className="mb-8">
        <h2 className="text-base font-bold text-gray-800 mb-4">Example Request</h2>
        <pre className="p-4 bg-slate-900 text-slate-200 text-xs font-mono rounded-xl overflow-x-auto leading-relaxed">
{`curl -X POST "https://sandbox.mediassist.in/api/v1/corporate/create" \\
  -H "Authorization: Bearer eyJhbGciOiJSUzI1NiJ9..." \\
  -H "x-api-key: ma_live_sk_xxxxxxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -H "x-request-id: 550e8400-e29b-41d4-a716-446655440000" \\
  -d '{"corporateName": "Acme Corp", "primaryEmail": "hr@acmecorp.com"}'`}
        </pre>
      </section>

      {/* Security notes */}
      <section>
        <h2 className="text-base font-bold text-gray-800 mb-4">Security Best Practices</h2>
        <div className="space-y-3">
          {[
            { icon: '🔒', title: 'Store credentials server-side', desc: 'Never embed your Bearer Token or API Key in frontend/client-side code. Use environment variables or a secrets manager.' },
            { icon: '🔄', title: 'Rotate tokens regularly', desc: 'Bearer Tokens have a limited lifetime. Implement automatic token refresh to avoid disruptions.' },
            { icon: '🌐', title: 'Use HTTPS only', desc: 'All API calls must be made over HTTPS. HTTP requests will be rejected.' },
            { icon: '🧪', title: 'Test in Sandbox first', desc: 'Always validate your integration in the Sandbox environment before switching to Production credentials.' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 p-4 bg-white border border-gray-200 rounded-xl">
              <span className="text-lg shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-semibold text-gray-800 mb-0.5">{item.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
