const ERROR_CODES = [
  {
    code: 'MISSING_REQUIRED_FIELD',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'A required field is absent from the request body. Check the message for the specific field name.',
  },
  {
    code: 'INVALID_INPUT',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'One or more fields have an invalid value. The message field identifies the failing field and reason.',
  },
  {
    code: 'INVALID_DATE_FORMAT',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'A date field does not match the required YYYY-MM-DD format.',
  },
  {
    code: 'DATE_RANGE_INVALID',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'policyStartDate is after policyEndDate, or plan dates fall outside the parent policy date range.',
  },
  {
    code: 'INVALID_EMAIL',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'The provided email address does not match a valid email format.',
  },
  {
    code: 'INVALID_PINCODE',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'The pincode is not exactly 6 numeric digits.',
  },
  {
    code: 'INVALID_ENUM_VALUE',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'A field value is not in the allowed set. Use the Master Data API to retrieve valid values.',
  },
  {
    code: 'INVALID_BOOLEAN',
    httpStatus: 400,
    errorType: 'ValidationError',
    description: 'A boolean field received a value other than true/false or 1/0.',
  },
  {
    code: 'UNAUTHORIZED',
    httpStatus: 401,
    errorType: 'AuthenticationError',
    description: 'The Bearer Token or API Key is missing, expired, or invalid. Re-authenticate and retry.',
  },
  {
    code: 'FORBIDDEN',
    httpStatus: 403,
    errorType: 'AuthorizationError',
    description: 'Your credentials are valid but do not have permission to perform this operation.',
  },
  {
    code: 'NOT_FOUND',
    httpStatus: 404,
    errorType: 'NotFoundError',
    description: 'The referenced resource (corporateId, policyId, planId, or memberPolId) does not exist.',
  },
  {
    code: 'DUPLICATE_RESOURCE',
    httpStatus: 409,
    errorType: 'ConflictError',
    description: 'A resource with the same unique identifier already exists (e.g. a duplicate policyNumber).',
  },
  {
    code: 'INTERNAL_ERROR',
    httpStatus: 500,
    errorType: 'ServerError',
    description: 'An unexpected server-side error. Retry with exponential back-off. Contact support if it persists.',
  },
];

const STATUS_STYLES = {
  400: 'bg-amber-50 text-amber-700 border border-amber-200',
  401: 'bg-red-50 text-red-700 border border-red-200',
  403: 'bg-red-50 text-red-700 border border-red-200',
  404: 'bg-orange-50 text-orange-700 border border-orange-200',
  409: 'bg-purple-50 text-purple-700 border border-purple-200',
  500: 'bg-red-50 text-red-700 border border-red-200',
};

const TYPE_STYLES = {
  ValidationError:    'bg-amber-100 text-amber-800',
  AuthenticationError: 'bg-red-100 text-red-800',
  AuthorizationError: 'bg-red-100 text-red-800',
  NotFoundError:      'bg-orange-100 text-orange-800',
  ConflictError:      'bg-purple-100 text-purple-800',
  ServerError:        'bg-gray-100 text-gray-700',
};

const ERROR_RESPONSE_EXAMPLE = `{
  "isSuccess": false,
  "errorType": "ValidationError",
  "errorCode": "INVALID_INPUT",
  "message": "e_PinCode must be exactly 6 numeric digits"
}`;

export default function ErrorCodesPage() {
  return (
    <div className="px-8 py-10 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Codes</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          All API errors follow a consistent JSON structure. Use <code className="font-mono text-xs bg-gray-100 px-1 rounded">errorCode</code> to
          identify the failure programmatically, and <code className="font-mono text-xs bg-gray-100 px-1 rounded">message</code> for
          human-readable context.
        </p>
      </div>

      {/* Error response shape */}
      <section className="mb-10">
        <h2 className="text-base font-bold text-gray-800 mb-3">Error Response Format</h2>
        <pre className="p-4 bg-slate-900 text-slate-200 text-xs font-mono rounded-xl overflow-x-auto leading-relaxed">
          {ERROR_RESPONSE_EXAMPLE}
        </pre>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { field: 'isSuccess',  desc: 'Always false for error responses.' },
            { field: 'errorType',  desc: 'High-level category of the error (e.g. ValidationError).' },
            { field: 'errorCode',  desc: 'Machine-readable code for programmatic handling.' },
            { field: 'message',    desc: 'Human-readable explanation. May include the failing field name.' },
          ].map((f) => (
            <div key={f.field} className="flex gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <code className="text-xs font-mono font-semibold text-blue-700 shrink-0">{f.field}</code>
              <span className="text-xs text-gray-500">{f.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Error codes table */}
      <section className="mb-10">
        <h2 className="text-base font-bold text-gray-800 mb-3">All Error Codes</h2>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-16">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Error Code</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-36 hidden sm:table-cell">Type</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</th>
              </tr>
            </thead>
            <tbody>
              {ERROR_CODES.map((err, i) => (
                <tr key={err.code} className={`border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                  <td className="px-4 py-3 align-top">
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-semibold ${STATUS_STYLES[err.httpStatus] || 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                      {err.httpStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <code className="text-xs font-mono font-semibold text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded">
                      {err.code}
                    </code>
                  </td>
                  <td className="px-4 py-3 align-top hidden sm:table-cell">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${TYPE_STYLES[err.errorType] || 'bg-gray-100 text-gray-600'}`}>
                      {err.errorType}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-gray-600 leading-relaxed">
                    {err.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Handling tips */}
      <section>
        <h2 className="text-base font-bold text-gray-800 mb-3">Handling Errors</h2>
        <div className="space-y-3">
          {[
            {
              title: 'Check isSuccess first',
              desc: 'Always check the isSuccess boolean before reading other fields. Never assume success based on HTTP 200 alone.',
            },
            {
              title: 'Use errorCode for branching',
              desc: 'Switch on errorCode for programmatic error handling. The message field may change; errorCode is stable.',
            },
            {
              title: 'Retry 5xx errors with back-off',
              desc: 'For INTERNAL_ERROR (500), implement exponential back-off starting at 1s. After 3 failed retries, surface the error to the user.',
            },
            {
              title: 'Validate before sending',
              desc: 'Pre-validate dates (YYYY-MM-DD), email formats, and pincodes (6 numeric digits) client-side to reduce roundtrips.',
            },
          ].map((tip) => (
            <div key={tip.title} className="flex gap-3 p-4 bg-white border border-gray-200 rounded-xl">
              <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-gray-800 mb-0.5">{tip.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
