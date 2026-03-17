import { motion } from 'framer-motion';
import {
  Search,
  Bell,
  GitBranch,
  RefreshCw,
  Play
} from 'lucide-react';

export function TopBar({ title, subtitle, onRunAllTests }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="page-title">
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={16} />
          <input type="text" placeholder="Search tests, tickets..." />
          <kbd className="text-mono">⌘K</kbd>
        </div>

        <div className="topbar-actions">
          <button className="topbar-btn" title="Sync with Jira">
            <RefreshCw size={18} />
          </button>
          <button className="topbar-btn" title="Notifications">
            <Bell size={18} />
            <span className="notification-dot" />
          </button>
          <div className="branch-indicator">
            <GitBranch size={14} />
            <span className="text-mono">main</span>
          </div>
          {onRunAllTests && (
            <button className="btn btn-primary btn-sm" onClick={onRunAllTests}>
              <Play size={14} />
              <span>Run All Tests</span>
            </button>
          )}
        </div>
      </div>

      <style>{`
        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-6);
          background: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
        }

        .page-title h1 {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          letter-spacing: var(--tracking-tight);
        }

        .subtitle {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin-top: 2px;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-subtle);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          width: 280px;
        }

        .search-box svg {
          color: var(--color-text-muted);
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: var(--text-sm);
          outline: none;
        }

        .search-box input::placeholder {
          color: var(--color-text-muted);
        }

        .search-box kbd {
          font-size: 10px;
          padding: 2px 6px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          color: var(--color-text-muted);
        }

        .topbar-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .topbar-btn {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: transparent;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .topbar-btn:hover {
          background: var(--color-bg-subtle);
          color: var(--color-text);
          border-color: var(--color-border-strong);
        }

        .notification-dot {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 6px;
          height: 6px;
          background: var(--color-error);
          border-radius: 50%;
        }

        .branch-indicator {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-md);
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
        }

        .branch-indicator svg {
          color: var(--color-success);
        }
      `}</style>
    </header>
  );
}
