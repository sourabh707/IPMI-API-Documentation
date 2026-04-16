import MethodBadge from '../components/MethodBadge';

const API_GROUPS = [
  {
    title: 'Corporate APIs',
    description: 'Create and manage corporate entities that act as the root of the enrollment hierarchy.',
    color: 'blue',
    apis: [
      { id: 'corporate-create', method: 'POST', path: '/corporate/create', label: 'Create Corporate' },
      { id: 'corporate-update', method: 'PUT',  path: '/corporate/update', label: 'Update Corporate' },
    ],
  },
  {
    title: 'Policy APIs',
    description: 'Define insurance policies under a corporate — including coverage dates, insurer, and policy category.',
    color: 'violet',
    apis: [
      { id: 'policy-create', method: 'POST', path: '/policy/create', label: 'Create Policy' },
      { id: 'policy-update', method: 'PUT',  path: '/policy/update', label: 'Update Policy' },
    ],
  },
  {
    title: 'Plan APIs',
    description: 'Configure coverage tiers under a policy, with sum insured, family definition, and co-pay settings.',
    color: 'emerald',
    apis: [
      { id: 'plan-create', method: 'POST', path: '/plan/create', label: 'Create Plan' },
      { id: 'plan-update', method: 'PUT',  path: '/plan/update', label: 'Update Plan' },
    ],
  },
  {
    title: 'Member APIs',
    description: 'Enroll employees and their dependents under a plan. Each member gets a unique memberPolId.',
    color: 'amber',
    apis: [
      { id: 'member-create', method: 'POST', path: '/member/create', label: 'Create Member' },
      { id: 'member-update', method: 'PUT',  path: '/member/update', label: 'Update Member' },
    ],
  },
];

const FLOW_STEPS = [
  { step: '1', title: 'Create Corporate', desc: 'Register the organisation in the system to get a corporateId.' },
  { step: '2', title: 'Create Policy',    desc: 'Define the insurance policy under the corporate using the corporateId.' },
  { step: '3', title: 'Create Plan',      desc: 'Add one or more coverage tiers under the policy — Gold, Silver, etc.' },
  { step: '4', title: 'Enroll Members',   desc: 'Enroll employees and dependents against a plan to receive a memberPolId.' },
];

export default function OverviewPage({ onNavigate }) {
  return (
    <div className="px-8 py-10 max-w-5xl">
      {/* Hero */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          <span className="text-xs font-medium text-blue-600">IPMI Enrollment API · v1</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Mediassist IPMI API</h1>
        <p className="text-gray-500 text-base leading-relaxed max-w-2xl">
          Integrate your platform with Mediassist's IPMI insurance enrollment system. Create corporates,
          define policies and plans, enroll members — all through a single REST API.
        </p>
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => onNavigate('getting-started')}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Started
          </button>
          <button
            onClick={() => onNavigate('authentication')}
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Authentication
          </button>
        </div>
      </div>

      {/* Base URL */}
      <div className="mb-10 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Base URL</p>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Sandbox</span>
            <code className="text-sm font-mono text-gray-700">https://sandbox.mediassist.in/api/v1</code>
          </div>
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-200">Production</span>
            <code className="text-sm font-mono text-gray-700">https://api.mediassist.in/api/v1</code>
          </div>
        </div>
      </div>

      {/* Enrollment flow */}
      <div className="mb-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Enrollment Flow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FLOW_STEPS.map((s, i) => (
            <div key={i} className="relative bg-white rounded-xl border border-gray-200 p-4">
              {i < FLOW_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-7 -right-2 w-4 text-gray-300 z-10">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mb-3">
                {s.step}
              </div>
              <p className="text-sm font-semibold text-gray-800 mb-1">{s.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* API Groups */}
      <div className="mb-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">API Reference</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {API_GROUPS.map((group) => (
            <div key={group.title} className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="text-sm font-bold text-gray-800 mb-1">{group.title}</h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">{group.description}</p>
              <div className="space-y-2">
                {group.apis.map((api) => (
                  <button
                    key={api.id}
                    onClick={() => onNavigate(api.id)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-transparent transition-all text-left"
                  >
                    <MethodBadge method={api.method} />
                    <code className="text-xs font-mono text-gray-600">{api.path}</code>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Master Data note */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex gap-3">
        <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-blue-800 mb-1">Use Master Data APIs for lookups</p>
          <p className="text-xs text-blue-600 leading-relaxed">
            Fields like <code className="font-mono bg-blue-100 px-1 rounded">insuranceCompId</code>,{' '}
            <code className="font-mono bg-blue-100 px-1 rounded">policyCategory</code>, and{' '}
            <code className="font-mono bg-blue-100 px-1 rounded">relation</code> expect IDs or values
            from the{' '}
            <button onClick={() => onNavigate('master-data-get')} className="underline font-medium">
              Master Data API
            </button>.
          </p>
        </div>
      </div>
    </div>
  );
}
