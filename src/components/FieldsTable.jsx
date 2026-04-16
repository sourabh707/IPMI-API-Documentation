const TYPE_COLORS = {
  string:  'bg-sky-100 text-sky-700',
  integer: 'bg-violet-100 text-violet-700',
  number:  'bg-amber-100 text-amber-700',
  boolean: 'bg-orange-100 text-orange-700',
  array:   'bg-emerald-100 text-emerald-700',
  object:  'bg-pink-100 text-pink-700',
};

function TypeBadge({ type }) {
  return (
    <span className={`inline-flex px-1.5 py-0.5 rounded text-xs font-mono font-medium ${TYPE_COLORS[type] || 'bg-gray-100 text-gray-600'}`}>
      {type}
    </span>
  );
}

export default function FieldsTable({ fields = [], title = 'Request Body' }) {
  if (!fields.length) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3">{title}</h3>
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-44">Field</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-24">Type</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-20">Required</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((f, i) => (
              <tr key={f.field} className={`border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                <td className="px-4 py-3 align-top">
                  <code className="text-xs font-mono font-semibold text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded">
                    {f.field}
                  </code>
                </td>
                <td className="px-4 py-3 align-top">
                  <TypeBadge type={f.type} />
                </td>
                <td className="px-4 py-3 align-top">
                  {f.required ? (
                    <span className="text-xs font-medium text-red-600 bg-red-50 px-1.5 py-0.5 rounded">required</span>
                  ) : (
                    <span className="text-xs text-gray-400">optional</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <p className="text-xs text-gray-600 leading-relaxed">{f.description}</p>
                  {f.example !== undefined && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      Example: <code className="font-mono text-gray-500">{JSON.stringify(f.example)}</code>
                    </p>
                  )}
                  {f.validation && (
                    <p className="text-xs text-amber-600 mt-0.5 flex items-start gap-1">
                      <svg className="w-3 h-3 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {f.validation}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
