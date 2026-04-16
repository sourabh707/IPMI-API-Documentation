function highlight(json) {
  return json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'text-purple-600 dark:text-purple-400';
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = 'text-blue-700 dark:text-blue-300';
          } else {
            cls = 'text-green-700 dark:text-green-400';
          }
        } else if (/true|false/.test(match)) {
          cls = 'text-orange-600 dark:text-orange-400';
        } else if (/null/.test(match)) {
          cls = 'text-red-500 dark:text-red-400';
        }
        return `<span class="${cls}">${match}</span>`;
      }
    );
}

export default function JsonViewer({ parsed }) {
  if (!parsed) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-600 text-sm">
        Paste valid JSON above to see formatted output
      </div>
    );
  }

  const formatted = JSON.stringify(parsed, null, 2);

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 overflow-auto max-h-[600px]">
      <pre
        className="p-4 text-sm font-mono leading-relaxed text-gray-800 dark:text-gray-200"
        dangerouslySetInnerHTML={{ __html: highlight(formatted) }}
      />
    </div>
  );
}
