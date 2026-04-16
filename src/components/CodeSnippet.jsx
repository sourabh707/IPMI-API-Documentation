import { useState } from 'react';
import { SANDBOX_URL, PROD_URL } from '../data/apis';

const LANGS = ['cURL', 'JavaScript', 'Python'];

function generateCurl(api, env, authToken, authApiKey) {
  const base = env === 'production' ? PROD_URL : SANDBOX_URL;
  const token = authToken || 'YOUR_BEARER_TOKEN';
  const key   = authApiKey || 'YOUR_API_KEY';
  const url = base + api.path.replace('{type}', 'insuranceCompany');

  if (api.method === 'GET') {
    return `curl "${url}" \\
  -H "Authorization: Bearer ${token}" \\
  -H "x-api-key: ${key}"`;
  }

  const body = JSON.stringify(api.exampleRequest, null, 2)
    .split('\n')
    .join('\n  ');

  return `curl -X ${api.method} "${url}" \\
  -H "Authorization: Bearer ${token}" \\
  -H "x-api-key: ${key}" \\
  -H "Content-Type: application/json" \\
  -d '${body}'`;
}

function generateJS(api, env, authToken, authApiKey) {
  const base = env === 'production' ? PROD_URL : SANDBOX_URL;
  const token = authToken || 'YOUR_BEARER_TOKEN';
  const key   = authApiKey || 'YOUR_API_KEY';
  const url = base + api.path.replace('{type}', 'insuranceCompany');

  if (api.method === 'GET') {
    return `const response = await fetch('${url}', {
  headers: {
    'Authorization': 'Bearer ${token}',
    'x-api-key': '${key}',
  },
});
const data = await response.json();
console.log(data);`;
  }

  const bodyStr = JSON.stringify(api.exampleRequest, null, 2)
    .split('\n')
    .join('\n  ');

  return `const response = await fetch('${url}', {
  method: '${api.method}',
  headers: {
    'Authorization': 'Bearer ${token}',
    'x-api-key': '${key}',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(${bodyStr}),
});
const data = await response.json();
console.log(data);`;
}

function generatePython(api, env, authToken, authApiKey) {
  const base = env === 'production' ? PROD_URL : SANDBOX_URL;
  const token = authToken || 'YOUR_BEARER_TOKEN';
  const key   = authApiKey || 'YOUR_API_KEY';
  const url = base + api.path.replace('{type}', 'insuranceCompany');

  const headers = `headers = {
    "Authorization": "Bearer ${token}",
    "x-api-key": "${key}",
}`;

  if (api.method === 'GET') {
    return `import requests

${headers}

response = requests.get("${url}", headers=headers)
print(response.json())`;
  }

  const payloadStr = JSON.stringify(api.exampleRequest, null, 4);

  return `import requests

${headers}

payload = ${payloadStr}

response = requests.${api.method.toLowerCase()}(
    "${url}",
    headers=headers,
    json=payload,
)
print(response.json())`;
}

function highlight(code) {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"([^"\\]*(\\.[^"\\]*)*)"/g, '<span class="text-emerald-400">"$1"</span>')
    .replace(/\b(\d+)\b/g, '<span class="text-amber-300">$1</span>')
    .replace(/\b(curl|import|requests|const|await|fetch|JSON|console|print)\b/g,
      '<span class="text-blue-400">$1</span>')
    .replace(/\b(true|false|null|None)\b/g, '<span class="text-orange-400">$1</span>')
    .replace(/ (-[A-Za-z]+)/g, ' <span class="text-sky-300">$1</span>');
}

export default function CodeSnippet({ api, env, authToken = '', authApiKey = '' }) {
  const [lang, setLang] = useState('cURL');
  const [copied, setCopied] = useState(false);

  const code =
    lang === 'cURL'         ? generateCurl(api, env, authToken, authApiKey)
    : lang === 'JavaScript' ? generateJS(api, env, authToken, authApiKey)
    :                         generatePython(api, env, authToken, authApiKey);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
      {/* Tab bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex gap-1">
          {LANGS.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                lang === l
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ${
            copied ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code */}
      <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-72 overflow-y-auto">
        <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
      </pre>
    </div>
  );
}
