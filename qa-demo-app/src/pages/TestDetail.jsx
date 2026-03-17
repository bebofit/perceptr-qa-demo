import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  Play,
  ChevronDown,
  ChevronRight,
  GitCommit,
  GitBranch,
  ExternalLink,
  FileCode,
  Link2,
  AlertCircle,
  Lightbulb,
  Video,
  RefreshCw,
  Bug,
  Bookmark,
  Layers,
  User,
  Calendar,
  Tag
} from 'lucide-react';
import { getTicketTypeColor, getPriorityColor, getStatusColor } from '../data/mockData';

export function TestDetail({ ticket, onBack, onRunTests }) {
  const [selectedTest, setSelectedTest] = useState(null);
  const [selectedRun, setSelectedRun] = useState(ticket?.testRuns?.[0] || null);
  const [showVideo, setShowVideo] = useState(false);

  if (!ticket) return null;

  const TypeIcon = ticket.type === 'bug' ? Bug : ticket.type === 'story' ? Bookmark : Layers;

  return (
    <div className="test-detail">
      {/* Header */}
      <div className="detail-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>Back to Tests</span>
        </button>

        <div className="header-actions">
          <button className="btn btn-secondary">
            <ExternalLink size={14} />
            <span>View in Jira</span>
          </button>
          <button className="btn btn-primary" onClick={() => onRunTests?.(ticket)}>
            <Play size={14} />
            <span>Run Tests</span>
          </button>
        </div>
      </div>

      <div className="detail-grid">
        {/* Left Column - Ticket Context */}
        <div className="detail-sidebar">
          {/* Ticket Card */}
          <div className="context-card">
            <div className="context-header">
              <div className="ticket-type-badge" style={{ backgroundColor: getTicketTypeColor(ticket.type) }}>
                <TypeIcon size={14} />
              </div>
              <span className="ticket-id text-mono">{ticket.id}</span>
              <span
                className="status-badge"
                style={{ backgroundColor: getStatusColor(ticket.status) }}
              >
                {ticket.status.replace('-', ' ')}
              </span>
            </div>

            <h1 className="ticket-title">{ticket.title}</h1>

            <p className="ticket-description">{ticket.description}</p>

            {/* Metadata */}
            <div className="ticket-metadata">
              <div className="meta-item">
                <User size={14} />
                <span>Assignee</span>
                <div className="meta-value">
                  <div className="avatar">{ticket.assignee.avatar}</div>
                  <span>{ticket.assignee.name}</span>
                </div>
              </div>
              <div className="meta-item">
                <AlertCircle size={14} style={{ color: getPriorityColor(ticket.priority) }} />
                <span>Priority</span>
                <span className="meta-value capitalize" style={{ color: getPriorityColor(ticket.priority) }}>
                  {ticket.priority}
                </span>
              </div>
              <div className="meta-item">
                <Calendar size={14} />
                <span>Sprint</span>
                <span className="meta-value">{ticket.sprint}</span>
              </div>
              <div className="meta-item">
                <Tag size={14} />
                <span>Points</span>
                <span className="meta-value">{ticket.storyPoints}</span>
              </div>
            </div>

            {/* Labels */}
            <div className="ticket-labels">
              {ticket.labels.map((label, i) => (
                <span key={i} className="label text-mono">{label}</span>
              ))}
            </div>
          </div>

          {/* Acceptance Criteria */}
          {ticket.acceptanceCriteria && (
            <div className="context-card">
              <h3 className="card-title">Acceptance Criteria</h3>
              <ul className="criteria-list">
                {ticket.acceptanceCriteria.map((criterion, i) => (
                  <li key={i}>
                    <CheckCircle size={14} className="criterion-check" />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Tickets */}
          <div className="context-card">
            <h3 className="card-title">
              <Link2 size={16} />
              Related Tickets
            </h3>
            <div className="related-list">
              {ticket.relatedTickets.map((related, i) => (
                <div key={i} className="related-item">
                  <span className="related-id text-mono">{related.id}</span>
                  <span className="related-title">{related.title}</span>
                  <span
                    className="related-status"
                    style={{ backgroundColor: getStatusColor(related.status) }}
                  >
                    {related.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Changes */}
          <div className="context-card">
            <h3 className="card-title">
              <FileCode size={16} />
              Code Changes
            </h3>
            <div className="changes-list">
              {ticket.codeChanges.map((change, i) => (
                <div key={i} className="change-item">
                  <span className="change-file text-mono">{change.file}</span>
                  <div className="change-stats">
                    <span className="additions">+{change.additions}</span>
                    <span className="deletions">-{change.deletions}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Tests & Results */}
        <div className="detail-main">
          {/* Test Summary */}
          <div className="summary-stats">
            <div className="summary-stat">
              <span className="stat-value">{ticket.tests.length}</span>
              <span className="stat-label">Total Tests</span>
            </div>
            <div className="summary-stat passed">
              <span className="stat-value">{ticket.tests.filter(t => t.status === 'passed').length}</span>
              <span className="stat-label">Passed</span>
            </div>
            <div className="summary-stat failed">
              <span className="stat-value">{ticket.tests.filter(t => t.status === 'failed').length}</span>
              <span className="stat-label">Failed</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{ticket.coverage}%</span>
              <span className="stat-label">Coverage</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{ticket.testRuns.length}</span>
              <span className="stat-label">Total Runs</span>
            </div>
          </div>

          {/* Test Results */}
          <div className="results-card">
            <div className="results-header">
              <h2>Test Results</h2>
              <div className="run-selector">
                <select
                  value={selectedRun?.id}
                  onChange={(e) => setSelectedRun(ticket.testRuns.find(r => r.id === e.target.value))}
                >
                  {ticket.testRuns.map((run) => (
                    <option key={run.id} value={run.id}>
                      {new Date(run.date).toLocaleString()} - {run.passed}/{run.passed + run.failed} passed
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Run Info */}
            {selectedRun && (
              <div className="run-info">
                <div className="run-detail">
                  <GitBranch size={14} />
                  <span className="text-mono">{selectedRun.branch}</span>
                </div>
                <div className="run-detail">
                  <GitCommit size={14} />
                  <span className="text-mono">{selectedRun.commit}</span>
                </div>
                <div className="run-detail">
                  <Clock size={14} />
                  <span>{selectedRun.duration}s</span>
                </div>
                <div className="run-detail">
                  <span className="trigger-badge">{selectedRun.trigger}</span>
                </div>
              </div>
            )}

            {/* Tests List */}
            <div className="tests-results-list">
              {ticket.tests.map((test, index) => (
                <motion.div
                  key={test.id}
                  className={`test-result-item ${test.status} ${selectedTest?.id === test.id ? 'expanded' : ''}`}
                  onClick={() => setSelectedTest(selectedTest?.id === test.id ? null : test)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="test-result-header">
                    <div className="test-status-icon">
                      {test.status === 'passed' && <CheckCircle size={18} />}
                      {test.status === 'failed' && <XCircle size={18} />}
                      {test.status === 'running' && <RefreshCw size={18} className="spinning" />}
                      {test.status === 'pending' && <Clock size={18} />}
                    </div>
                    <div className="test-info">
                      <span className="test-name text-mono">{test.name}</span>
                      <div className="test-meta">
                        {test.duration && <span>{test.duration}s</span>}
                        <span>Run {test.runCount}x</span>
                        {test.lastRun && <span>Last: {new Date(test.lastRun).toLocaleDateString()}</span>}
                      </div>
                    </div>
                    <div className="test-actions">
                      <button
                        className="video-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTest(test);
                          setShowVideo(true);
                        }}
                        title="View recording"
                      >
                        <Video size={16} />
                      </button>
                      <ChevronRight size={18} className={`expand-icon ${selectedTest?.id === test.id ? 'expanded' : ''}`} />
                    </div>
                  </div>

                  {/* Expanded Error Details */}
                  <AnimatePresence>
                    {selectedTest?.id === test.id && test.error && (
                      <motion.div
                        className="test-error-details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <div className="error-message">
                          <strong>Error:</strong> {test.error.message}
                        </div>
                        <div className="error-comparison">
                          <div className="expected">
                            <span className="label">Expected:</span>
                            <code>{test.error.expected}</code>
                          </div>
                          <div className="actual">
                            <span className="label">Actual:</span>
                            <code>{test.error.actual}</code>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recommendation */}
          {ticket.recommendation && (
            <motion.div
              className="recommendation-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="rec-header">
                <Lightbulb size={20} />
                <h3>Perceptr Recommendation</h3>
              </div>
              <div className="rec-content">
                <div className="rec-type-badge">
                  {ticket.recommendation.type === 'fix' ? 'Fix Required' : 'Suggestion'}
                </div>
                <h4>{ticket.recommendation.title}</h4>
                <p>{ticket.recommendation.description}</p>
                <div className="rec-file">
                  <FileCode size={14} />
                  <span className="text-mono">{ticket.recommendation.file}:{ticket.recommendation.line}</span>
                </div>
                <pre className="rec-code">
                  <code>{ticket.recommendation.code}</code>
                </pre>
                <div className="rec-actions">
                  <button className="btn btn-primary">Apply Fix</button>
                  <button className="btn btn-secondary">View in Editor</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Run History */}
          <div className="history-card">
            <h3>Run History</h3>
            <div className="history-chart">
              {ticket.testRuns.slice().reverse().map((run, index) => {
                const total = run.passed + run.failed;
                const passRate = (run.passed / total) * 100;

                return (
                  <div
                    key={run.id}
                    className={`history-bar ${selectedRun?.id === run.id ? 'selected' : ''}`}
                    onClick={() => setSelectedRun(run)}
                    title={`${run.passed}/${total} passed - ${new Date(run.date).toLocaleString()}`}
                  >
                    <div className="bar-fill" style={{ height: `${passRate}%` }} />
                    <div className="bar-label text-mono">{index + 1}</div>
                  </div>
                );
              })}
            </div>
            <div className="history-legend">
              <span>Oldest</span>
              <span>Latest</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && selectedTest && (
          <motion.div
            className="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              className="video-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="video-header">
                <h3>Test Recording: {selectedTest.name}</h3>
                <button className="close-btn" onClick={() => setShowVideo(false)}>×</button>
              </div>
              <div className="video-player">
                <div className="video-placeholder">
                  <Video size={48} />
                  <p>Test Recording</p>
                  <span className="text-mono">{selectedTest.duration}s playback</span>
                  <div className="fake-timeline">
                    <div className="timeline-progress" />
                  </div>
                  <div className="video-steps">
                    <div className="step">Navigate to /settings</div>
                    <div className="step">Click "Appearance" tab</div>
                    <div className="step">Toggle dark mode switch</div>
                    <div className="step">Verify theme changes</div>
                    <div className="step completed">✓ Assert element visible</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .test-detail {
          padding: var(--space-6);
        }

        .detail-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-6);
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: transparent;
          border: none;
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .back-btn:hover {
          background: var(--color-bg-subtle);
          color: var(--color-text);
        }

        .header-actions {
          display: flex;
          gap: var(--space-2);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: var(--space-6);
        }

        .detail-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .context-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
        }

        .context-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .ticket-type-badge {
          width: 24px;
          height: 24px;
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

        .status-badge {
          font-size: 10px;
          font-weight: var(--font-medium);
          padding: 2px 8px;
          border-radius: var(--radius-full);
          color: white;
          text-transform: capitalize;
          margin-left: auto;
        }

        .ticket-title {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          line-height: var(--leading-snug);
        }

        .ticket-description {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
          line-height: var(--leading-relaxed);
          margin-bottom: var(--space-4);
          white-space: pre-wrap;
        }

        .ticket-metadata {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          padding: var(--space-4) 0;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          margin-bottom: var(--space-4);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
        }

        .meta-item > span:first-of-type {
          color: var(--color-text-muted);
          min-width: 70px;
        }

        .meta-value {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-left: auto;
        }

        .meta-value.capitalize {
          text-transform: capitalize;
        }

        .avatar {
          width: 24px;
          height: 24px;
          border-radius: var(--radius-full);
          background: var(--color-accent);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: var(--font-semibold);
        }

        .ticket-labels {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .label {
          font-size: 10px;
          padding: 4px 10px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          color: var(--color-text-secondary);
        }

        .card-title {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-4);
        }

        .criteria-list {
          list-style: none;
        }

        .criteria-list li {
          display: flex;
          align-items: flex-start;
          gap: var(--space-2);
          padding: var(--space-2) 0;
          font-size: var(--text-sm);
          border-bottom: 1px solid var(--color-border-subtle);
        }

        .criteria-list li:last-child {
          border-bottom: none;
        }

        .criterion-check {
          color: var(--color-success);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .related-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .related-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-sm);
          font-size: var(--text-sm);
        }

        .related-id {
          color: var(--color-text-secondary);
          font-size: var(--text-xs);
        }

        .related-title {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .related-status {
          font-size: 9px;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          color: white;
        }

        .changes-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .change-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-2);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-sm);
        }

        .change-file {
          font-size: 11px;
          color: var(--color-text-secondary);
          max-width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .change-stats {
          display: flex;
          gap: var(--space-2);
          font-size: 11px;
        }

        .change-stats .additions {
          color: var(--color-success);
        }

        .change-stats .deletions {
          color: var(--color-error);
        }

        .detail-main {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .summary-stats {
          display: flex;
          gap: var(--space-4);
        }

        .summary-stat {
          flex: 1;
          padding: var(--space-4);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .summary-stat.passed .stat-value {
          color: var(--color-success);
        }

        .summary-stat.failed .stat-value {
          color: var(--color-error);
        }

        .summary-stat .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
        }

        .summary-stat .stat-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .results-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--color-border);
        }

        .results-header h2 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }

        .run-selector select {
          padding: var(--space-2) var(--space-3);
          font-size: var(--text-sm);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-bg-subtle);
        }

        .run-info {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-3) var(--space-5);
          background: var(--color-bg-subtle);
          border-bottom: 1px solid var(--color-border);
        }

        .run-detail {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
        }

        .trigger-badge {
          padding: 2px 8px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          font-size: 10px;
          text-transform: capitalize;
        }

        .tests-results-list {
          padding: var(--space-2);
        }

        .test-result-item {
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          overflow: hidden;
        }

        .test-result-item:hover {
          background: var(--color-bg-subtle);
        }

        .test-result-item.passed .test-status-icon {
          color: var(--color-success);
        }

        .test-result-item.failed {
          background: var(--color-error-bg);
        }

        .test-result-item.failed .test-status-icon {
          color: var(--color-error);
        }

        .test-result-item.running .test-status-icon {
          color: var(--color-info);
        }

        .test-result-item.pending .test-status-icon {
          color: var(--color-text-muted);
        }

        .test-result-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3);
        }

        .test-info {
          flex: 1;
        }

        .test-name {
          display: block;
          font-size: var(--text-sm);
          margin-bottom: 2px;
        }

        .test-meta {
          display: flex;
          gap: var(--space-3);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .test-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .video-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .video-btn:hover {
          background: var(--color-accent);
          border-color: var(--color-accent);
          color: white;
        }

        .expand-icon {
          color: var(--color-text-muted);
          transition: transform var(--transition-fast);
        }

        .expand-icon.expanded {
          transform: rotate(90deg);
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .test-error-details {
          padding: 0 var(--space-3) var(--space-3) calc(var(--space-3) + 30px);
        }

        .error-message {
          padding: var(--space-2) var(--space-3);
          background: var(--color-error);
          color: white;
          font-size: var(--text-sm);
          border-radius: var(--radius-sm);
          margin-bottom: var(--space-3);
        }

        .error-comparison {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2);
        }

        .error-comparison > div {
          padding: var(--space-2);
          border-radius: var(--radius-sm);
          font-size: var(--text-xs);
        }

        .expected {
          background: var(--color-success-bg);
        }

        .actual {
          background: var(--color-error-bg);
        }

        .error-comparison .label {
          display: block;
          font-weight: var(--font-semibold);
          margin-bottom: 4px;
        }

        .error-comparison code {
          font-family: var(--font-mono);
          word-break: break-all;
        }

        .recommendation-card {
          background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
          border: 1px solid var(--color-warning-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .rec-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-4) var(--space-5);
          background: rgba(245, 158, 11, 0.1);
          border-bottom: 1px solid var(--color-warning-border);
          color: var(--color-warning);
        }

        .rec-header h3 {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
        }

        .rec-content {
          padding: var(--space-5);
        }

        .rec-type-badge {
          display: inline-block;
          font-size: 10px;
          font-weight: var(--font-semibold);
          padding: 4px 10px;
          background: var(--color-error-bg);
          color: var(--color-error);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-3);
        }

        .rec-content h4 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-2);
        }

        .rec-content p {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-4);
        }

        .rec-file {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: var(--text-xs);
          margin-bottom: var(--space-3);
        }

        .rec-code {
          background: #1a1a1a;
          color: #e5e5e5;
          padding: var(--space-4);
          border-radius: var(--radius-md);
          font-family: var(--font-mono);
          font-size: 12px;
          line-height: 1.6;
          overflow-x: auto;
          margin-bottom: var(--space-4);
        }

        .rec-actions {
          display: flex;
          gap: var(--space-2);
        }

        .history-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
        }

        .history-card h3 {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-4);
        }

        .history-chart {
          display: flex;
          align-items: flex-end;
          gap: var(--space-2);
          height: 100px;
          padding: var(--space-2);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-2);
        }

        .history-bar {
          flex: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          cursor: pointer;
        }

        .bar-fill {
          width: 100%;
          background: var(--color-success);
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
          transition: all var(--transition-base);
        }

        .history-bar:hover .bar-fill {
          background: var(--color-info);
        }

        .history-bar.selected .bar-fill {
          background: var(--color-accent);
        }

        .bar-label {
          font-size: 9px;
          color: var(--color-text-muted);
          margin-top: 4px;
        }

        .history-legend {
          display: flex;
          justify-content: space-between;
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        /* Video Modal */
        .video-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: var(--z-modal);
        }

        .video-modal {
          width: 800px;
          max-width: 90%;
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .video-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--color-border);
        }

        .video-header h3 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }

        .close-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          font-size: 24px;
          color: var(--color-text-muted);
          cursor: pointer;
          border-radius: var(--radius-md);
        }

        .close-btn:hover {
          background: var(--color-bg-subtle);
        }

        .video-player {
          aspect-ratio: 16/9;
          background: #1a1a1a;
        }

        .video-placeholder {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--color-text-muted);
          padding: var(--space-8);
        }

        .video-placeholder svg {
          margin-bottom: var(--space-3);
          opacity: 0.5;
        }

        .video-placeholder p {
          font-size: var(--text-lg);
          margin-bottom: var(--space-1);
        }

        .fake-timeline {
          width: 100%;
          max-width: 400px;
          height: 4px;
          background: rgba(255,255,255,0.1);
          border-radius: var(--radius-full);
          margin: var(--space-4) 0;
          overflow: hidden;
        }

        .timeline-progress {
          width: 65%;
          height: 100%;
          background: var(--color-success);
          animation: progress 3s linear infinite;
        }

        @keyframes progress {
          0% { width: 0; }
          100% { width: 100%; }
        }

        .video-steps {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          text-align: left;
          font-size: var(--text-sm);
        }

        .video-steps .step {
          padding: var(--space-2) var(--space-3);
          background: rgba(255,255,255,0.05);
          border-radius: var(--radius-sm);
        }

        .video-steps .step.completed {
          background: rgba(34, 197, 94, 0.2);
          color: var(--color-success);
        }
      `}</style>
    </div>
  );
}
