import { API_DEFINITIONS, SANDBOX_URL, PROD_URL } from '../data/apis';

/* ── Postman Collection (v2.1.0) ── */
function buildPostmanCollection() {
  const makeItem = (api) => {
    const urlRaw = `{{base_url}}${api.path}`;
    const pathSegments = api.path.replace(/^\//, '').split('/');

    const item = {
      name: api.title,
      request: {
        method: api.method,
        header: [
          { key: 'Authorization', value: 'Bearer {{bearer_token}}', type: 'text' },
          { key: 'x-api-key',     value: '{{api_key}}',            type: 'text' },
          { key: 'Content-Type',  value: 'application/json',       type: 'text' },
        ],
        url: {
          raw: urlRaw,
          host: ['{{base_url}}'],
          path: pathSegments,
          ...(api.pathParams?.length > 0 && {
            variable: api.pathParams.map((p) => ({
              key: p.field,
              value: String(p.example),
              description: p.description,
            })),
          }),
        },
        description: api.description,
      },
      response: [
        {
          name: 'Success',
          status: 'OK',
          code: 200,
          _postman_previewlanguage: 'json',
          header: [{ key: 'Content-Type', value: 'application/json' }],
          body: JSON.stringify(api.exampleResponse, null, 2),
          originalRequest: { method: api.method, url: { raw: urlRaw } },
        },
      ],
    };

    if (api.exampleRequest) {
      item.request.body = {
        mode: 'raw',
        raw: JSON.stringify(api.exampleRequest, null, 2),
        options: { raw: { language: 'json' } },
      };
    }

    return item;
  };

  const groups = [
    { name: 'Corporate APIs',  category: 'corporate'    },
    { name: 'Policy APIs',     category: 'policy'       },
    { name: 'Plan APIs',       category: 'plan'         },
    { name: 'Member APIs',     category: 'member'       },
    { name: 'Master Data',     category: 'master-data'  },
  ];

  const items = groups.map((g) => ({
    name: g.name,
    item: Object.values(API_DEFINITIONS)
      .filter((api) => api.category === g.category)
      .map(makeItem),
  }));

  return {
    info: {
      name: 'Mediassist IPMI Enrollment API',
      _postman_id: 'mediassist-ipmi-v1',
      description:
        'Partner-facing REST API for IPMI insurance enrollment. Create corporates, define policies and plans, enroll members.',
      schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
    },
    item: items,
    variable: [
      { key: 'base_url',      value: SANDBOX_URL,  type: 'string', description: 'Switch to prod URL for live calls' },
      { key: 'bearer_token',  value: '',           type: 'string', description: 'Your Mediassist Bearer Token' },
      { key: 'api_key',       value: '',           type: 'string', description: 'Your Mediassist API Key' },
    ],
  };
}

/* ── OpenAPI 3.0 Spec ── */
function buildOpenAPISpec() {
  const paths = {};

  Object.values(API_DEFINITIONS).forEach((api) => {
    if (!paths[api.path]) paths[api.path] = {};

    const method = api.method.toLowerCase();

    const required = (api.requestFields || []).filter((f) => f.required).map((f) => f.field);
    const properties = {};
    (api.requestFields || []).forEach((f) => {
      properties[f.field] = {
        type: f.type === 'integer' ? 'integer' : f.type === 'number' ? 'number' : f.type === 'boolean' ? 'boolean' : f.type === 'array' ? 'array' : 'string',
        description: f.description,
        example: f.example,
      };
    });

    const operation = {
      summary: api.title,
      description: api.description,
      tags: [api.category],
      security: [{ bearerAuth: [] }, { apiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              example: api.exampleResponse,
            },
          },
        },
        '400': { $ref: '#/components/responses/ValidationError' },
        '401': { $ref: '#/components/responses/Unauthorized' },
        '404': { $ref: '#/components/responses/NotFound' },
      },
    };

    if (api.pathParams?.length > 0) {
      operation.parameters = api.pathParams.map((p) => ({
        name: p.field,
        in: 'path',
        required: true,
        description: p.description,
        schema: { type: 'string' },
        example: p.example,
      }));
    }

    if (api.requestFields?.length > 0 && api.method !== 'GET') {
      operation.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              ...(required.length > 0 && { required }),
              properties,
            },
            ...(api.exampleRequest && { example: api.exampleRequest }),
          },
        },
      };
    }

    paths[api.path][method] = operation;
  });

  return {
    openapi: '3.0.3',
    info: {
      title: 'Mediassist IPMI Enrollment API',
      description: 'Partner-facing REST API for IPMI insurance enrollment.',
      version: '1.0.0',
      contact: { name: 'Mediassist API Support', email: 'api-support@mediassist.in' },
    },
    servers: [
      { url: SANDBOX_URL,  description: 'Sandbox' },
      { url: PROD_URL,     description: 'Production' },
    ],
    paths,
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        apiKey:     { type: 'apiKey', in: 'header', name: 'x-api-key' },
      },
      responses: {
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              example: { isSuccess: false, errorType: 'ValidationError', errorCode: 'INVALID_INPUT', message: 'Validation failed' },
            },
          },
        },
        Unauthorized: {
          description: 'Unauthorized',
          content: {
            'application/json': {
              example: { isSuccess: false, errorType: 'AuthenticationError', errorCode: 'UNAUTHORIZED', message: 'Invalid credentials' },
            },
          },
        },
        NotFound: {
          description: 'Resource not found',
          content: {
            'application/json': {
              example: { isSuccess: false, errorType: 'NotFoundError', errorCode: 'NOT_FOUND', message: 'Resource not found' },
            },
          },
        },
      },
    },
  };
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function DownloadCard({ icon, title, badge, description, filename, buildData, meta }) {
  const handleDownload = () => downloadJSON(buildData(), filename);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-lg">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-gray-900">{title}</h3>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{badge}</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
        </div>
      </div>

      {meta && (
        <div className="grid grid-cols-2 gap-2">
          {meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-0.5 p-2.5 bg-gray-50 rounded-lg">
              <span className="text-xs text-gray-400">{m.label}</span>
              <span className="text-xs font-semibold text-gray-700">{m.value}</span>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={handleDownload}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Download {filename}
      </button>
    </div>
  );
}

export default function DownloadsPage() {
  const apiCount = Object.keys(API_DEFINITIONS).length;

  return (
    <div className="px-8 py-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Downloads</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          Import ready-to-use collections into your tooling. All files are auto-generated
          from the live API definitions — always up to date.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 mb-10">
        <DownloadCard
          icon="📮"
          title="Postman Collection"
          badge="v2.1.0"
          description="Import into Postman to explore all APIs with pre-filled example payloads. Set your bearer_token and api_key as collection variables to authenticate all requests at once."
          filename="mediassist-ipmi-postman.json"
          buildData={buildPostmanCollection}
          meta={[
            { label: 'Endpoints', value: `${apiCount} requests` },
            { label: 'Groups', value: '5 folders' },
            { label: 'Format', value: 'Collection v2.1' },
            { label: 'Variables', value: 'base_url, bearer_token, api_key' },
          ]}
        />

        <DownloadCard
          icon="📄"
          title="OpenAPI Specification"
          badge="3.0.3"
          description="Machine-readable API spec in OpenAPI 3.0 format. Import into Swagger UI, Insomnia, ReadMe, or any OpenAPI-compatible toolchain for validation and mocking."
          filename="mediassist-ipmi-openapi.json"
          buildData={buildOpenAPISpec}
          meta={[
            { label: 'Endpoints', value: `${apiCount} operations` },
            { label: 'Format', value: 'OpenAPI 3.0.3' },
            { label: 'Auth schemes', value: 'Bearer + API Key' },
            { label: 'Servers', value: 'Sandbox + Production' },
          ]}
        />
      </div>

      {/* Usage tips */}
      <section>
        <h2 className="text-base font-bold text-gray-800 mb-3">How to use</h2>
        <div className="space-y-3">
          {[
            {
              title: 'Postman — set collection variables',
              desc: 'After importing, open the collection → Variables tab and set bearer_token and api_key. All requests will inherit these automatically.',
            },
            {
              title: 'Swagger UI — serve locally',
              desc: 'Run npx @redocly/cli preview-docs mediassist-ipmi-openapi.json in a terminal to browse the spec in a local Swagger UI instance.',
            },
            {
              title: 'Insomnia — import via OpenAPI',
              desc: 'In Insomnia, go to File → Import → From File and select the OpenAPI JSON. Insomnia will create a request collection from the spec.',
            },
          ].map((tip) => (
            <div key={tip.title} className="flex gap-3 p-4 bg-white border border-gray-200 rounded-xl">
              <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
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
