import { useState } from 'react';
import { NAV_ITEMS } from '../data/apis';
import MethodBadge from './MethodBadge';

export default function Sidebar({ currentPage, onNavigate, env, onEnvChange, customApis = {}, onAdminClick }) {
  const [expanded, setExpanded] = useState({
    corporate: true,
    policy: true,
    plan: true,
    member: true,
    'master-data': true,
    'custom-apis': true,
  });

  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const customApiList = Object.values(customApis);

  return (
    <aside className="w-60 shrink-0 bg-slate-900 flex flex-col sticky top-0 h-screen overflow-y-auto">
      {/* Brand */}
      <div className="px-4 py-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-white leading-tight">Mediassist</div>
            <div className="text-xs text-slate-400">IPMI API Docs</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto">
        {NAV_ITEMS.map((item, idx) => {
          if (item.type === 'divider') {
            return <div key={idx} className="my-2 border-t border-slate-800" />;
          }

          if (item.type === 'page') {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full text-left px-3 py-1.5 rounded-md text-sm mb-0.5 transition-colors ${
                  active
                    ? 'bg-slate-700 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          }

          if (item.type === 'group') {
            const isOpen = expanded[item.id] !== false;
            return (
              <div key={item.id} className="mb-1">
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between px-3 py-1.5 mb-0.5 rounded-md hover:bg-slate-800 transition-colors group"
                >
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider group-hover:text-slate-400">
                    {item.label}
                  </span>
                  <svg
                    className={`w-3 h-3 text-slate-600 transition-transform ${isOpen ? '' : '-rotate-90'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isOpen && item.items.map((sub) => {
                  const active = currentPage === sub.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => onNavigate(sub.id)}
                      className={`w-full text-left flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-md text-sm mb-0.5 transition-colors ${
                        active
                          ? 'bg-slate-700 text-white'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                      }`}
                    >
                      <MethodBadge method={sub.method} />
                      <span className="truncate text-xs">{sub.label}</span>
                    </button>
                  );
                })}
              </div>
            );
          }

          return null;
        })}

        {/* Custom APIs group */}
        {customApiList.length > 0 && (
          <>
            <div className="my-2 border-t border-slate-800" />
            <div className="mb-1">
              <button
                onClick={() => toggle('custom-apis')}
                className="w-full flex items-center justify-between px-3 py-1.5 mb-0.5 rounded-md hover:bg-slate-800 transition-colors group"
              >
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider group-hover:text-slate-400 flex items-center gap-1.5">
                  Custom APIs
                  <span className="normal-case font-medium bg-slate-700 text-slate-300 px-1 rounded text-[10px]">
                    {customApiList.length}
                  </span>
                </span>
                <svg
                  className={`w-3 h-3 text-slate-600 transition-transform ${expanded['custom-apis'] !== false ? '' : '-rotate-90'}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {expanded['custom-apis'] !== false && customApiList.map((api) => {
                const active = currentPage === api.id;
                return (
                  <button
                    key={api.id}
                    onClick={() => onNavigate(api.id)}
                    className={`w-full text-left flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-md text-sm mb-0.5 transition-colors ${
                      active
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                    }`}
                  >
                    <MethodBadge method={api.method} />
                    <span className="truncate text-xs">{api.title}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </nav>

      {/* Environment toggle */}
      <div className="px-4 py-3 border-t border-slate-800 shrink-0">
        <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">Environment</p>
        <div className="flex gap-1 p-1 bg-slate-800 rounded-lg">
          {['sandbox', 'production'].map((e) => (
            <button
              key={e}
              onClick={() => onEnvChange(e)}
              className={`flex-1 py-1 rounded-md text-xs font-medium capitalize transition-all ${
                env === e
                  ? 'bg-slate-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {e}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <div className={`w-1.5 h-1.5 rounded-full ${env === 'production' ? 'bg-green-400' : 'bg-amber-400'}`} />
          <span className="text-xs text-slate-500">{env === 'production' ? 'Production' : 'Sandbox'} active</span>
        </div>
      </div>

      {/* Admin link */}
      <div className="px-4 pb-3 shrink-0">
        <button
          onClick={onAdminClick}
          className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-xs text-slate-600 hover:text-slate-400 hover:bg-slate-800 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Admin
        </button>
      </div>
    </aside>
  );
}
