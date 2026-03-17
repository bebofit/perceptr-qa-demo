import { motion } from 'framer-motion';
import {
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TestTube2,
  FileText,
  Zap,
  ArrowRight,
  GitCommit,
  Brain
} from 'lucide-react';
import { dashboardStats, recentActivity, tickets } from '../data/mockData';

export function Dashboard({ onNavigate, onSelectTicket }) {
  return (
    <div className="dashboard">
      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard
          title="Total Tests"
          value={dashboardStats.totalTests}
          icon={<TestTube2 size={20} />}
          trend="+4 this week"
          color="default"
        />
        <StatCard
          title="Passing"
          value={dashboardStats.passingTests}
          subtitle={`${Math.round((dashboardStats.passingTests / dashboardStats.totalTests) * 100)}%`}
          icon={<CheckCircle size={20} />}
          color="success"
        />
        <StatCard
          title="Failing"
          value={dashboardStats.failingTests}
          icon={<XCircle size={20} />}
          color="error"
          alert
        />
        <StatCard
          title="Coverage"
          value={`${dashboardStats.coverage}%`}
          icon={<TrendingUp size={20} />}
          trend="+3% from last week"
          color="info"
        />
      </div>

      <div className="dashboard-grid">
        {/* Recent Activity */}
        <motion.div
          className="card activity-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card-header">
            <h2>Recent Activity</h2>
            <button className="btn btn-ghost btn-sm">View all</button>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity, index) => (
              <ActivityItem key={index} activity={activity} />
            ))}
          </div>
        </motion.div>

        {/* Tickets Needing Attention */}
        <motion.div
          className="card attention-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card-header">
            <h2>Needs Attention</h2>
            <span className="badge badge-error">1 failing</span>
          </div>
          <div className="attention-list">
            {tickets
              .filter(t => t.tests.some(test => test.status === 'failed'))
              .map((ticket) => (
                <div
                  key={ticket.id}
                  className="attention-item"
                  onClick={() => {
                    onSelectTicket(ticket);
                    onNavigate('test-detail');
                  }}
                >
                  <div className="attention-header">
                    <span className="ticket-id text-mono">{ticket.id}</span>
                    <span className="badge badge-error">
                      {ticket.tests.filter(t => t.status === 'failed').length} failed
                    </span>
                  </div>
                  <p className="attention-title">{ticket.title}</p>
                  <div className="attention-meta">
                    <span className="text-mono">{ticket.tests.length} tests</span>
                    <span>•</span>
                    <span>{ticket.coverage}% coverage</span>
                  </div>
                  <div className="attention-action">
                    <span>View details</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              ))}
          </div>
        </motion.div>

        {/* Test Run Summary */}
        <motion.div
          className="card runs-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card-header">
            <h2>Latest Test Runs</h2>
            <button className="btn btn-ghost btn-sm">
              <Clock size={14} />
              History
            </button>
          </div>
          <div className="runs-list">
            {tickets.slice(0, 3).flatMap(t => t.testRuns.slice(0, 1).map(run => ({ ...run, ticket: t }))).map((run, index) => (
              <div key={run.id} className="run-item">
                <div className="run-status">
                  {run.failed === 0 ? (
                    <CheckCircle size={16} className="status-success" />
                  ) : (
                    <XCircle size={16} className="status-error" />
                  )}
                </div>
                <div className="run-info">
                  <div className="run-header">
                    <span className="ticket-id text-mono">{run.ticket.id}</span>
                    <span className="run-time text-mono">{formatTime(run.date)}</span>
                  </div>
                  <div className="run-stats">
                    <span className="passed">{run.passed} passed</span>
                    {run.failed > 0 && <span className="failed">{run.failed} failed</span>}
                    <span className="duration">{run.duration}s</span>
                  </div>
                </div>
                <div className="run-meta">
                  <GitCommit size={12} />
                  <span className="text-mono">{run.commit}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Knowledge Summary */}
        <motion.div
          className="card knowledge-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="card-header">
            <h2>
              <Brain size={18} />
              Product Knowledge
            </h2>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('knowledge')}
            >
              View all
            </button>
          </div>
          <div className="knowledge-summary">
            <div className="knowledge-stat">
              <span className="stat-value">24</span>
              <span className="stat-label">Pages mapped</span>
            </div>
            <div className="knowledge-stat">
              <span className="stat-value">87</span>
              <span className="stat-label">Components</span>
            </div>
            <div className="knowledge-stat">
              <span className="stat-value">12</span>
              <span className="stat-label">Critical flows</span>
            </div>
            <div className="knowledge-stat">
              <span className="stat-value">6</span>
              <span className="stat-label">API endpoints</span>
            </div>
          </div>
          <div className="knowledge-update">
            <Zap size={14} />
            <span>Last updated 2 hours ago</span>
          </div>
        </motion.div>
      </div>

      <style>{`
        .dashboard {
          padding: var(--space-6);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-4);
          margin-bottom: var(--space-6);
        }

        @media (max-width: 1200px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-6);
        }

        @media (max-width: 1200px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }

        .card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--color-border);
        }

        .card-header h2 {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }

        .activity-list {
          padding: var(--space-2);
        }

        .attention-list {
          padding: var(--space-4);
        }

        .attention-item {
          padding: var(--space-4);
          background: var(--color-error-bg);
          border: 1px solid var(--color-error-border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .attention-item:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .attention-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-2);
        }

        .ticket-id {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .attention-title {
          font-weight: var(--font-medium);
          margin-bottom: var(--space-2);
          line-height: var(--leading-snug);
        }

        .attention-meta {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--space-3);
        }

        .attention-action {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-error);
        }

        .runs-list {
          padding: var(--space-2);
        }

        .run-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-3);
          border-radius: var(--radius-md);
          transition: background var(--transition-fast);
        }

        .run-item:hover {
          background: var(--color-bg-subtle);
        }

        .run-status .status-success {
          color: var(--color-success);
        }

        .run-status .status-error {
          color: var(--color-error);
        }

        .run-info {
          flex: 1;
        }

        .run-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;
        }

        .run-time {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .run-stats {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-xs);
        }

        .run-stats .passed {
          color: var(--color-success);
        }

        .run-stats .failed {
          color: var(--color-error);
        }

        .run-stats .duration {
          color: var(--color-text-muted);
        }

        .run-meta {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: 10px;
          color: var(--color-text-muted);
          padding: 4px 8px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-sm);
        }

        .knowledge-summary {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-4);
          padding: var(--space-5);
        }

        .knowledge-stat {
          text-align: center;
          padding: var(--space-3);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-md);
        }

        .knowledge-stat .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          color: var(--color-text);
        }

        .knowledge-stat .stat-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .knowledge-update {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-3);
          background: var(--color-bg-subtle);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          border-top: 1px solid var(--color-border);
        }

        .knowledge-update svg {
          color: var(--color-warning);
        }
      `}</style>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon, trend, color, alert }) {
  const colorMap = {
    default: 'var(--color-text-secondary)',
    success: 'var(--color-success)',
    error: 'var(--color-error)',
    info: 'var(--color-info)',
  };

  return (
    <motion.div
      className={`stat-card ${alert ? 'alert' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="stat-header">
        <span className="stat-icon" style={{ color: colorMap[color] }}>{icon}</span>
        <span className="stat-title">{title}</span>
      </div>
      <div className="stat-value-row">
        <span className="stat-value" style={{ color: colorMap[color] }}>{value}</span>
        {subtitle && <span className="stat-subtitle">{subtitle}</span>}
      </div>
      {trend && <span className="stat-trend">{trend}</span>}

      <style>{`
        .stat-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          transition: all var(--transition-base);
        }

        .stat-card:hover {
          border-color: var(--color-border-strong);
          box-shadow: var(--shadow-md);
        }

        .stat-card.alert {
          background: var(--color-error-bg);
          border-color: var(--color-error-border);
        }

        .stat-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .stat-title {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .stat-value-row {
          display: flex;
          align-items: baseline;
          gap: var(--space-2);
        }

        .stat-card .stat-value {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: var(--font-bold);
        }

        .stat-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
        }

        .stat-trend {
          display: block;
          margin-top: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-success);
        }
      `}</style>
    </motion.div>
  );
}

function ActivityItem({ activity }) {
  const getIcon = () => {
    switch (activity.type) {
      case 'test_run':
        return activity.result === 'success' ? (
          <CheckCircle size={16} className="icon-success" />
        ) : (
          <XCircle size={16} className="icon-warning" />
        );
      case 'test_generated':
        return <Zap size={16} className="icon-info" />;
      case 'knowledge_update':
        return <Brain size={16} className="icon-default" />;
      default:
        return <FileText size={16} />;
    }
  };

  const getMessage = () => {
    switch (activity.type) {
      case 'test_run':
        return (
          <>
            Tests for <span className="text-mono">{activity.ticket}</span>:{' '}
            <span className="passed">{activity.passed} passed</span>
            {activity.failed > 0 && <span className="failed">, {activity.failed} failed</span>}
          </>
        );
      case 'test_generated':
        return (
          <>
            Generated {activity.count} tests for <span className="text-mono">{activity.ticket}</span>
          </>
        );
      case 'knowledge_update':
        return (
          <>
            Updated product knowledge: {activity.pages} pages, {activity.components} components
          </>
        );
      default:
        return 'Activity';
    }
  };

  return (
    <div className="activity-item">
      <div className="activity-icon">{getIcon()}</div>
      <div className="activity-content">
        <p>{getMessage()}</p>
        <span className="activity-time">{activity.time}</span>
      </div>

      <style>{`
        .activity-item {
          display: flex;
          gap: var(--space-3);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          transition: background var(--transition-fast);
        }

        .activity-item:hover {
          background: var(--color-bg-subtle);
        }

        .activity-icon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg-muted);
          border-radius: var(--radius-md);
        }

        .activity-icon .icon-success {
          color: var(--color-success);
        }

        .activity-icon .icon-warning {
          color: var(--color-warning);
        }

        .activity-icon .icon-info {
          color: var(--color-info);
        }

        .activity-icon .icon-default {
          color: var(--color-text-secondary);
        }

        .activity-content {
          flex: 1;
        }

        .activity-content p {
          font-size: var(--text-sm);
          line-height: var(--leading-snug);
        }

        .activity-content .passed {
          color: var(--color-success);
        }

        .activity-content .failed {
          color: var(--color-error);
        }

        .activity-time {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
}

function formatTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now - date;
  const hours = Math.floor(diff / (1000 * 60 * 60));

  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
