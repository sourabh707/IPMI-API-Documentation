function Step({ n, title, children }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
          {n}
        </div>
        <div className="w-px flex-1 bg-gray-200 mt-2" />
      </div>
      <div className="pb-8 min-w-0 flex-1">
        <h3 className="text-sm font-bold text-gray-900 mb-2 mt-1.5">{title}</h3>
        <div className="text-sm text-gray-600 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function CodeBlock({ code, lang = 'json' }) {
  return (
    <pre className="mt-3 p-4 bg-slate-900 text-slate-200 text-xs font-mono rounded-xl overflow-x-auto leading-relaxed">
      <code>{code}</code>
    </pre>
  );
}

export default function GettingStartedPage({ onNavigate }) {
  return (
    <div className="px-8 py-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Getting Started</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          This guide walks you through making your first API call to the Mediassist IPMI Enrollment API.
        </p>
      </div>

      <div className="mb-10">
        <h2 className="text-base font-bold text-gray-800 mb-2">Prerequisites</h2>
        <ul className="space-y-1.5 text-sm text-gray-600 list-none">
          {[
            'A Mediassist partner account with API access enabled',
            'Your Bearer Token and API Key (provided by Mediassist)',
            'Basic familiarity with REST APIs and JSON',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <Step n="1" title="Get your credentials">
          <p>Contact your Mediassist account manager to receive your API credentials:</p>
          <div className="mt-3 p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
            <div className="flex items-center gap-3">
              <code className="text-xs font-mono font-semibold text-gray-700 w-36 shrink-0">Bearer Token</code>
              <span className="text-xs text-gray-500">Used in the Authorization header</span>
            </div>
            <div className="flex items-center gap-3">
              <code className="text-xs font-mono font-semibold text-gray-700 w-36 shrink-0">API Key</code>
              <span className="text-xs text-gray-500">Used in the x-api-key header</span>
            </div>
          </div>
        </Step>

        <Step n="2" title="Choose your environment">
          <p>The API is available in two environments. Always develop and test against sandbox before going live.</p>
          <div className="mt-3 space-y-2">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-3">
              <span className="text-xs font-semibold text-amber-700 w-20 shrink-0">Sandbox</span>
              <code className="text-xs font-mono text-amber-800">https://sandbox.mediassist.in/api/v1</code>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
              <span className="text-xs font-semibold text-green-700 w-20 shrink-0">Production</span>
              <code className="text-xs font-mono text-green-800">https://api.mediassist.in/api/v1</code>
            </div>
          </div>
        </Step>

        <Step n="3" title="Add required headers">
          <p>Every request must include these headers:</p>
          <CodeBlock code={`Authorization: Bearer YOUR_BEARER_TOKEN
x-api-key: YOUR_API_KEY
Content-Type: application/json`} lang="http" />
          <p className="mt-3">
            Optionally, include <code className="font-mono text-xs bg-gray-100 px-1 rounded">x-request-id</code> with a unique UUID
            for request tracking and debugging.
          </p>
        </Step>

        <Step n="4" title="Fetch master data">
          <p>
            Before creating policies or enrolling members, fetch the required lookup values using the{' '}
            <button onClick={() => onNavigate?.('master-data-get')} className="text-blue-600 underline font-medium">
              Master Data API
            </button>.
            You'll need IDs for insurance companies, relations, policy categories, and claim types.
          </p>
          <CodeBlock code={`curl "https://sandbox.mediassist.in/api/v1/master-data/insuranceCompany" \\
  -H "Authorization: Bearer YOUR_BEARER_TOKEN" \\
  -H "x-api-key: YOUR_API_KEY"`} lang="bash" />
        </Step>

        <Step n="5" title="Create your first corporate">
          <p>Create a corporate entity. The returned <code className="font-mono text-xs bg-gray-100 px-1 rounded">corporateId</code> is used in all subsequent calls.</p>
          <CodeBlock code={`curl -X POST "https://sandbox.mediassist.in/api/v1/corporate/create" \\
  -H "Authorization: Bearer YOUR_BEARER_TOKEN" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "corporateName": "Acme Corp",
    "primaryEmail": "hr@acmecorp.com",
    "e_PinCode": "400001"
  }'`} />
          <p className="mt-3">On success, you receive:</p>
          <CodeBlock code={`{
  "isSuccess": true,
  "errorType": "None",
  "corporateId": 1422124
}`} />
        </Step>

        <div className="flex gap-4 pl-12">
          <button
            onClick={() => onNavigate?.('corporate-create')}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Full API Reference
          </button>
          <button
            onClick={() => onNavigate?.('authentication')}
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Authentication Details
          </button>
        </div>
      </div>
    </div>
  );
}
