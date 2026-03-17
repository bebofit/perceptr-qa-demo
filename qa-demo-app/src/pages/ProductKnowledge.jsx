import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Layout,
  Layers,
  GitBranch,
  Server,
  Code,
  RefreshCw,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Zap,
  Eye,
  FileCode
} from 'lucide-react';
import { productKnowledge } from '../data/mockData';

export function ProductKnowledge() {
  const [activeSection, setActiveSection] = useState('pages');

  return (
    <div className="knowledge-page">
      {/* Header Stats */}
      <div className="knowledge-header">
        <div className="header-main">
          <div className="knowledge-icon">
            <Brain size={32} />
          </div>
          <div>
            <h1>{productKnowledge.appName}</h1>
            <p>{productKnowledge.description}</p>
          </div>
        </div>

        <div className="header-stats">
          <div className="header-stat">
            <span className="stat-value">{productKnowledge.totalPages}</span>
            <span className="stat-label">Pages</span>
          </div>
          <div className="header-stat">
            <span className="stat-value">{productKnowledge.totalComponents}</span>
            <span className="stat-label">Components</span>
          </div>
          <div className="header-stat">
            <span className="stat-value">{productKnowledge.totalFlows}</span>
            <span className="stat-label">Flows</span>
          </div>
        </div>

        <div className="header-actions">
          <div className="last-updated">
            <Zap size={14} />
            <span>Updated {productKnowledge.lastUpdated}</span>
          </div>
          <button className="btn btn-secondary">
            <RefreshCw size={14} />
            <span>Rescan</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="knowledge-tabs">
        {[
          { id: 'pages', label: 'Pages & Components', icon: Layout },
          { id: 'flows', label: 'Critical Flows', icon: GitBranch },
          { id: 'api', label: 'API Endpoints', icon: Server },
          { id: 'tech', label: 'Tech Stack', icon: Code },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab ${activeSection === tab.id ? 'active' : ''}`}
              onClick={() => setActiveSection(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="knowledge-content">
        {activeSection === 'pages' && (
          <motion.div
            className="pages-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {productKnowledge.pages.map((page, index) => (
              <motion.div
                key={page.path}
                className="page-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="page-header">
                  <Layout size={18} />
                  <h3>{page.name}</h3>
                </div>
                <span className="page-path text-mono">{page.path}</span>
                <div className="components-list">
                  <span className="components-label">Components:</span>
                  <div className="component-tags">
                    {page.components.map((comp, i) => (
                      <span key={i} className="component-tag text-mono">{comp}</span>
                    ))}
                  </div>
                </div>
                <div className="page-actions">
                  <button className="action-link">
                    <Eye size={14} />
                    <span>Preview</span>
                  </button>
                  <button className="action-link">
                    <FileCode size={14} />
                    <span>View tests</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeSection === 'flows' && (
          <motion.div
            className="flows-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {productKnowledge.criticalFlows.map((flow, index) => (
              <motion.div
                key={flow.name}
                className={`flow-card priority-${flow.priority}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flow-header">
                  <div className="flow-info">
                    <GitBranch size={18} />
                    <h3>{flow.name}</h3>
                  </div>
                  <span className={`priority-badge ${flow.priority}`}>
                    {flow.priority}
                  </span>
                </div>
                <div className="flow-steps">
                  {flow.steps.map((step, i) => (
                    <div key={i} className="flow-step">
                      <div className="step-number">{i + 1}</div>
                      <span>{step}</span>
                      {i < flow.steps.length - 1 && (
                        <ChevronRight size={14} className="step-arrow" />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flow-status">
                  <CheckCircle size={14} />
                  <span>Covered by 4 tests</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeSection === 'api' && (
          <motion.div
            className="api-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {productKnowledge.apiEndpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.path}
                className="api-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="api-method-badge" data-method={endpoint.method}>
                  {endpoint.method}
                </div>
                <div className="api-info">
                  <span className="api-path text-mono">{endpoint.path}</span>
                  <span className="api-description">{endpoint.description}</span>
                </div>
                <div className="api-status">
                  <CheckCircle size={14} />
                  <span>Tested</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeSection === 'tech' && (
          <motion.div
            className="tech-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {productKnowledge.techStack.map((tech, index) => (
              <motion.div
                key={tech}
                className="tech-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Code size={24} />
                <span>{tech}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Insights Panel */}
      <div className="insights-panel">
        <h3>
          <Zap size={18} />
          AI Insights
        </h3>
        <div className="insights-list">
          <div className="insight-item success">
            <CheckCircle size={16} />
            <div>
              <strong>Good coverage on checkout flow</strong>
              <p>Payment flow has 6 comprehensive tests covering all acceptance criteria</p>
            </div>
          </div>
          <div className="insight-item warning">
            <AlertTriangle size={16} />
            <div>
              <strong>Product search needs more tests</strong>
              <p>Only 62% coverage - consider adding edge case tests for filters</p>
            </div>
          </div>
          <div className="insight-item info">
            <Brain size={16} />
            <div>
              <strong>Detected new component: ReviewForm</strong>
              <p>Found in latest code changes - no tests generated yet</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .knowledge-page {
          padding: var(--space-6);
        }

        .knowledge-header {
          display: flex;
          align-items: center;
          gap: var(--space-6);
          padding: var(--space-6);
          background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-6);
        }

        .header-main {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          flex: 1;
        }

        .knowledge-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-accent);
          color: white;
          border-radius: var(--radius-lg);
        }

        .header-main h1 {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-1);
        }

        .header-main p {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .header-stats {
          display: flex;
          gap: var(--space-6);
        }

        .header-stat {
          text-align: center;
        }

        .header-stat .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: var(--font-bold);
        }

        .header-stat .stat-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .header-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--space-2);
        }

        .last-updated {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .last-updated svg {
          color: var(--color-success);
        }

        .knowledge-tabs {
          display: flex;
          gap: var(--space-2);
          margin-bottom: var(--space-6);
        }

        .tab {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-5);
          font-family: var(--font-body);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-text-secondary);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab:hover {
          background: var(--color-bg-subtle);
          border-color: var(--color-border-strong);
        }

        .tab.active {
          background: var(--color-accent);
          color: var(--color-text-inverse);
          border-color: var(--color-accent);
        }

        .knowledge-content {
          margin-bottom: var(--space-6);
        }

        .pages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-4);
        }

        .page-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          transition: all var(--transition-base);
        }

        .page-card:hover {
          border-color: var(--color-border-strong);
          box-shadow: var(--shadow-md);
        }

        .page-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .page-header h3 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }

        .page-path {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--space-4);
        }

        .components-list {
          margin-bottom: var(--space-4);
        }

        .components-label {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--space-2);
        }

        .component-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-1);
        }

        .component-tag {
          font-size: 10px;
          padding: 2px 8px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-sm);
          color: var(--color-text-secondary);
        }

        .page-actions {
          display: flex;
          gap: var(--space-3);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-border);
        }

        .action-link {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .action-link:hover {
          color: var(--color-accent);
        }

        .flows-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .flow-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
        }

        .flow-card.priority-critical {
          border-left: 3px solid var(--color-error);
        }

        .flow-card.priority-high {
          border-left: 3px solid var(--color-warning);
        }

        .flow-card.priority-medium {
          border-left: 3px solid var(--color-info);
        }

        .flow-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }

        .flow-info {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .flow-info h3 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }

        .priority-badge {
          font-size: var(--text-xs);
          font-weight: var(--font-medium);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          text-transform: capitalize;
        }

        .priority-badge.critical {
          background: var(--color-error-bg);
          color: var(--color-error);
        }

        .priority-badge.high {
          background: var(--color-warning-bg);
          color: var(--color-warning);
        }

        .priority-badge.medium {
          background: var(--color-info-bg);
          color: var(--color-info);
        }

        .flow-steps {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-4);
        }

        .flow-step {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-md);
          font-size: var(--text-sm);
        }

        .step-number {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-accent);
          color: white;
          border-radius: 50%;
          font-size: 10px;
          font-weight: var(--font-semibold);
        }

        .step-arrow {
          color: var(--color-text-muted);
          margin-left: var(--space-2);
        }

        .flow-status {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-success);
        }

        .api-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .api-card {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
        }

        .api-method-badge {
          padding: 4px 10px;
          font-size: var(--text-xs);
          font-weight: var(--font-bold);
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
        }

        .api-method-badge[data-method="GET"] {
          background: var(--color-success-bg);
          color: var(--color-success);
        }

        .api-method-badge[data-method="POST"] {
          background: var(--color-info-bg);
          color: var(--color-info);
        }

        .api-method-badge[data-method="PATCH"] {
          background: var(--color-warning-bg);
          color: var(--color-warning);
        }

        .api-info {
          flex: 1;
        }

        .api-path {
          display: block;
          font-size: var(--text-sm);
          margin-bottom: 2px;
        }

        .api-description {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .api-status {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-success);
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: var(--space-4);
        }

        .tech-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-6);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-align: center;
          font-weight: var(--font-medium);
          transition: all var(--transition-base);
        }

        .tech-card:hover {
          border-color: var(--color-border-strong);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .tech-card svg {
          color: var(--color-text-muted);
        }

        .insights-panel {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
        }

        .insights-panel h3 {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-4);
          color: var(--color-warning);
        }

        .insights-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .insight-item {
          display: flex;
          gap: var(--space-3);
          padding: var(--space-4);
          border-radius: var(--radius-md);
        }

        .insight-item.success {
          background: var(--color-success-bg);
        }

        .insight-item.success svg {
          color: var(--color-success);
        }

        .insight-item.warning {
          background: var(--color-warning-bg);
        }

        .insight-item.warning svg {
          color: var(--color-warning);
        }

        .insight-item.info {
          background: var(--color-info-bg);
        }

        .insight-item.info svg {
          color: var(--color-info);
        }

        .insight-item strong {
          display: block;
          font-size: var(--text-sm);
          margin-bottom: var(--space-1);
        }

        .insight-item p {
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
        }
      `}</style>
    </div>
  );
}
