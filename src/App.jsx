import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ApiDoc from './components/ApiDoc';
import OverviewPage from './pages/OverviewPage';
import GettingStartedPage from './pages/GettingStartedPage';
import AuthenticationPage from './pages/AuthenticationPage';
import ErrorCodesPage from './pages/ErrorCodesPage';
import AdminPage from './pages/AdminPage';
import { API_DEFINITIONS } from './data/apis';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('overview');
  const [env, setEnv]                 = useLocalStorage('ma-env', 'sandbox');
  const [authToken, setAuthToken]     = useLocalStorage('ma-token', '');
  const [authApiKey, setAuthApiKey]   = useLocalStorage('ma-apikey', '');
  const [customApis, setCustomApis]   = useLocalStorage('ma-custom-apis', {});

  // Merge built-in + custom API definitions
  const allApis = { ...API_DEFINITIONS, ...customApis };
  const apiDef  = allApis[currentPage];

  const handleAddApi = (parsed) => {
    setCustomApis((prev) => ({ ...prev, [parsed.id]: parsed }));
  };

  const handleDeleteApi = (id) => {
    setCustomApis((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    // If currently viewing the deleted API, go back to overview
    if (currentPage === id) setCurrentPage('overview');
  };

  // Admin page takes over the full viewport
  if (currentPage === 'admin') {
    return (
      <AdminPage
        customApis={customApis}
        onAddApi={handleAddApi}
        onDeleteApi={handleDeleteApi}
        onBack={() => setCurrentPage('overview')}
      />
    );
  }

  function renderContent() {
    if (apiDef) {
      return (
        <ApiDoc
          key={currentPage}
          api={apiDef}
          env={env}
          authToken={authToken}
          authApiKey={authApiKey}
          onAuthChange={(token, key) => {
            setAuthToken(token);
            setAuthApiKey(key);
          }}
        />
      );
    }
    switch (currentPage) {
      case 'getting-started': return <GettingStartedPage onNavigate={setCurrentPage} />;
      case 'authentication':  return <AuthenticationPage />;
      case 'error-codes':     return <ErrorCodesPage />;
      default:                return <OverviewPage onNavigate={setCurrentPage} />;
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        env={env}
        onEnvChange={setEnv}
        customApis={customApis}
        onAdminClick={() => setCurrentPage('admin')}
      />
      <main className="flex-1 min-w-0 overflow-y-auto bg-white">
        {renderContent()}
      </main>
    </div>
  );
}
