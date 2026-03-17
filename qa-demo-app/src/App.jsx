import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Layout/Sidebar';
import { TopBar } from './components/Layout/TopBar';
import { TestSimulation } from './components/TestSimulation';
import { Dashboard } from './pages/Dashboard';
import { TestsList } from './pages/TestsList';
import { TestDetail } from './pages/TestDetail';
import { ProductKnowledge } from './pages/ProductKnowledge';
import './styles/design-system.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showSimulation, setShowSimulation] = useState(false);
  const [simulationTicket, setSimulationTicket] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (page !== 'test-detail') {
      setSelectedTicket(null);
    }
  };

  const handleSelectTicket = (ticket) => {
    setSelectedTicket(ticket);
    setCurrentPage('test-detail');
  };

  const handleRunTests = (ticket) => {
    setSimulationTicket(ticket);
    setShowSimulation(true);
  };

  const handleSimulationComplete = (ticket) => {
    // Could update test results here
    console.log('Simulation complete for', ticket.id);
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard':
        return { title: 'Dashboard', subtitle: 'Overview of your test suite' };
      case 'tests':
        return { title: 'Tests', subtitle: 'All generated tests by ticket' };
      case 'test-detail':
        return { title: selectedTicket?.id || 'Test Detail', subtitle: selectedTicket?.title };
      case 'knowledge':
        return { title: 'Product Knowledge', subtitle: 'What Perceptr understands about your app' };
      case 'integrations':
        return { title: 'Integrations', subtitle: 'Connect your tools' };
      case 'settings':
        return { title: 'Settings', subtitle: 'Configure your workspace' };
      default:
        return { title: 'Perceptr', subtitle: '' };
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={handleNavigate}
            onSelectTicket={handleSelectTicket}
            onRunTests={handleRunTests}
          />
        );
      case 'tests':
        return (
          <TestsList
            onSelectTicket={handleSelectTicket}
            onRunTests={handleRunTests}
          />
        );
      case 'test-detail':
        return (
          <TestDetail
            ticket={selectedTicket}
            onBack={() => handleNavigate('tests')}
            onRunTests={handleRunTests}
          />
        );
      case 'knowledge':
        return <ProductKnowledge />;
      case 'integrations':
        return <PlaceholderPage title="Integrations" description="Connect Jira, GitHub, and other tools" />;
      case 'settings':
        return <PlaceholderPage title="Settings" description="Configure your workspace preferences" />;
      default:
        return (
          <Dashboard
            onNavigate={handleNavigate}
            onSelectTicket={handleSelectTicket}
            onRunTests={handleRunTests}
          />
        );
    }
  };

  const pageInfo = getPageTitle();

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="app-main">
        <TopBar
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          onRunAllTests={currentPage === 'tests' ? () => console.log('Run all') : undefined}
        />
        <div className="app-content">
          {renderPage()}
        </div>
      </div>

      {/* Test Simulation Modal */}
      <AnimatePresence>
        {showSimulation && (
          <TestSimulation
            ticket={simulationTicket}
            isOpen={showSimulation}
            onClose={() => setShowSimulation(false)}
            onComplete={handleSimulationComplete}
          />
        )}
      </AnimatePresence>

      <style>{`
        .app-layout {
          display: flex;
          min-height: 100vh;
        }

        .app-main {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          background: var(--color-bg-subtle);
        }

        .app-content {
          flex: 1;
          overflow-y: auto;
        }
      `}</style>
    </div>
  );
}

function PlaceholderPage({ title, description }) {
  return (
    <div className="placeholder-page">
      <h2>{title}</h2>
      <p>{description}</p>
      <p className="coming-soon">Coming soon...</p>

      <style>{`
        .placeholder-page {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 400px;
          text-align: center;
          color: var(--color-text-muted);
        }

        .placeholder-page h2 {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          color: var(--color-text);
          margin-bottom: var(--space-2);
        }

        .placeholder-page p {
          font-size: var(--text-sm);
        }

        .placeholder-page .coming-soon {
          margin-top: var(--space-4);
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          font-size: var(--text-xs);
        }
      `}</style>
    </div>
  );
}

export default App;
