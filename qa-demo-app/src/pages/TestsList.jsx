import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Search,
  ChevronRight,
  Play,
  AlertCircle,
  Loader2,
  Bug,
  Bookmark,
  Layers
} from 'lucide-react';
import { tickets, getTicketTypeColor, getPriorityColor, getStatusColor } from '../data/mockData';

export function TestsList({ onSelectTicket, onRunTests }) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTickets = tickets.filter(ticket => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!ticket.id.toLowerCase().includes(query) &&
          !ticket.title.toLowerCase().includes(query)) {
        return false;
      }
    }

    if (filter === 'all') return true;
    if (filter === 'passing') return ticket.tests.every(t => t.status === 'passed');
    if (filter === 'failing') return ticket.tests.some(t => t.status === 'failed');
    if (filter === 'running') return ticket.tests.some(t => t.status === 'running');
    return true;
  });

  const getTestStats = (tests) => {
    return {
      passed: tests.filter(t => t.status === 'passed').length,
      failed: tests.filter(t => t.status === 'failed').length,
      running: tests.filter(t => t.status === 'running').length,
      pending: tests.filter(t => t.status === 'pending').length,
    };
  };

  return (
    <div className="tests-list-page">
      {/* Filters */}
      <div className="filters-bar">
        <div className="filter-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {[
            { id: 'all', label: 'All', count: tickets.length },
            { id: 'passing', label: 'Passing', count: tickets.filter(t => t.tests.every(test => test.status === 'passed')).length },
            { id: 'failing', label: 'Failing', count: tickets.filter(t => t.tests.some(test => test.status === 'failed')).length },
            { id: 'running', label: 'Running', count: tickets.filter(t => t.tests.some(test => test.status === 'running')).length },
          ].map(tab => (
            <button
              key={tab.id}
              className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
              onClick={() => setFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="tab-count text-mono">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      <div className="tickets-grid">
        <AnimatePresence>
          {filteredTickets.map((ticket, index) => {
            const stats = getTestStats(ticket.tests);
            const TypeIcon = ticket.type === 'bug' ? Bug : ticket.type === 'story' ? Bookmark : Layers;

            return (
              <motion.div
                key={ticket.id}
                className="ticket-row"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectTicket(ticket)}
              >
                {/* Ticket Info */}
                <div className="ticket-main">
                  <div className="ticket-header-row">
                    <div className="ticket-type-badge" style={{ backgroundColor: getTicketTypeColor(ticket.type) }}>
                      <TypeIcon size={12} />
                    </div>
                    <span className="ticket-id text-mono">{ticket.id}</span>
                    <span
                      className="ticket-status-badge"
                      style={{ backgroundColor: getStatusColor(ticket.status) }}
                    >
                      {ticket.status.replace('-', ' ')}
                    </span>
                    <span
                      className="ticket-priority"
                      style={{ color: getPriorityColor(ticket.priority) }}
                    >
                      <AlertCircle size={12} />
                      {ticket.priority}
                    </span>
                  </div>
                  <h3 className="ticket-title">{ticket.title}</h3>
                  <div className="ticket-meta">
                    <span>Assigned to {ticket.assignee.name}</span>
                    <span>•</span>
                    <span>{ticket.sprint}</span>
                    <span>•</span>
                    <span>{ticket.storyPoints} pts</span>
                  </div>
                </div>

                {/* Test Stats */}
                <div className="test-stats">
                  <div className="stat-group">
                    <span className="stat-label">Tests</span>
                    <div className="stat-pills">
                      {stats.passed > 0 && (
                        <span className="pill pill-success">
                          <CheckCircle size={12} />
                          {stats.passed}
                        </span>
                      )}
                      {stats.failed > 0 && (
                        <span className="pill pill-error">
                          <XCircle size={12} />
                          {stats.failed}
                        </span>
                      )}
                      {stats.running > 0 && (
                        <span className="pill pill-running">
                          <Loader2 size={12} className="spinning" />
                          {stats.running}
                        </span>
                      )}
                      {stats.pending > 0 && (
                        <span className="pill pill-pending">
                          <Clock size={12} />
                          {stats.pending}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="stat-group">
                    <span className="stat-label">Coverage</span>
                    <div className="coverage-bar-container">
                      <div className="coverage-bar">
                        <div
                          className="coverage-fill"
                          style={{
                            width: `${ticket.coverage}%`,
                            backgroundColor: ticket.coverage >= 80 ? 'var(--color-success)' : 'var(--color-warning)'
                          }}
                        />
                      </div>
                      <span className="coverage-value text-mono">{ticket.coverage}%</span>
                    </div>
                  </div>

                  <div className="stat-group">
                    <span className="stat-label">Runs</span>
                    <span className="runs-count text-mono">{ticket.testRuns.length}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="ticket-actions">
                  <button
                    className="action-btn"
                    title="Run tests"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRunTests?.(ticket);
                    }}
                  >
                    <Play size={16} />
                  </button>
                  <ChevronRight size={18} className="chevron" />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <style>{`
        .tests-list-page {
          padding: var(--space-6);
        }

        .filters-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-6);
          padding: var(--space-4);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }

        .filter-search {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-subtle);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          width: 300px;
        }

        .filter-search svg {
          color: var(--color-text-muted);
        }

        .filter-search input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: var(--text-sm);
          outline: none;
        }

        .filter-tabs {
          display: flex;
          gap: var(--space-2);
        }

        .filter-tab {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          font-family: var(--font-body);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-text-secondary);
          background: transparent;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .filter-tab:hover {
          background: var(--color-bg-subtle);
        }

        .filter-tab.active {
          background: var(--color-accent);
          color: var(--color-text-inverse);
          border-color: var(--color-accent);
        }

        .tab-count {
          font-size: var(--text-xs);
          padding: 2px 6px;
          background: rgba(0,0,0,0.1);
          border-radius: var(--radius-full);
        }

        .filter-tab.active .tab-count {
          background: rgba(255,255,255,0.2);
        }

        .tickets-grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .ticket-row {
          display: flex;
          align-items: center;
          gap: var(--space-6);
          padding: var(--space-5);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .ticket-row:hover {
          border-color: var(--color-border-strong);
          box-shadow: var(--shadow-md);
          transform: translateY(-1px);
        }

        .ticket-main {
          flex: 1;
          min-width: 0;
        }

        .ticket-header-row {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .ticket-type-badge {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .ticket-id {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .ticket-status-badge {
          font-size: 10px;
          font-weight: var(--font-medium);
          padding: 2px 8px;
          border-radius: var(--radius-full);
          color: white;
          text-transform: capitalize;
        }

        .ticket-priority {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          font-weight: var(--font-medium);
          text-transform: capitalize;
        }

        .ticket-title {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-2);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ticket-meta {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .test-stats {
          display: flex;
          align-items: center;
          gap: var(--space-8);
        }

        .stat-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .stat-label {
          font-size: 10px;
          font-weight: var(--font-semibold);
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: var(--tracking-wide);
        }

        .stat-pills {
          display: flex;
          gap: var(--space-1);
        }

        .pill {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          font-size: var(--text-xs);
          font-weight: var(--font-medium);
          border-radius: var(--radius-sm);
        }

        .pill-success {
          background: var(--color-success-bg);
          color: var(--color-success);
        }

        .pill-error {
          background: var(--color-error-bg);
          color: var(--color-error);
        }

        .pill-running {
          background: var(--color-info-bg);
          color: var(--color-info);
        }

        .pill-pending {
          background: var(--color-bg-muted);
          color: var(--color-text-muted);
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .coverage-bar-container {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .coverage-bar {
          width: 60px;
          height: 6px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .coverage-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width var(--transition-slow);
        }

        .coverage-value {
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
        }

        .runs-count {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
        }

        .ticket-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: var(--color-bg-subtle);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .action-btn:hover {
          background: var(--color-accent);
          border-color: var(--color-accent);
          color: var(--color-text-inverse);
        }

        .chevron {
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
}
