import TypeBadge from './TypeBadge';

export default function SchemaTable({ schema }) {
  if (!schema.length) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-600 text-sm">
        Paste valid JSON above to see the schema
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-700">
            <th className="text-left px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-400 w-1/3">Field</th>
            <th className="text-left px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-400 w-24">Type</th>
            <th className="text-left px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-400 w-24">Required</th>
            <th className="text-left px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-400">Example</th>
            <th className="text-left px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-400">Description</th>
          </tr>
        </thead>
        <tbody>
          {schema.map((row, i) => {
            const depth = row.key.split('.').length - 1;
            const displayKey = row.key.split('.').pop();
            return (
              <tr
                key={i}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50/60 dark:hover:bg-gray-800/30 transition-colors duration-100"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-gray-800 dark:text-gray-200">
                  {depth > 0 && (
                    <span className="text-gray-300 dark:text-gray-600 select-none">
                      {'  '.repeat(depth)}└
                    </span>
                  )}
                  {displayKey}
                </td>
                <td className="px-4 py-2.5">
                  <TypeBadge type={row.type} />
                </td>
                <td className="px-4 py-2.5">
                  <span className={`text-xs font-medium ${row.required ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400'}`}>
                    {row.required ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500 dark:text-gray-400 max-w-[120px] truncate">
                  {row.example}
                </td>
                <td className="px-4 py-2.5 text-gray-600 dark:text-gray-400">{row.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
