import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  TestTube2,
  Brain,
  Settings,
  Plug,
  HelpCircle,
  ChevronDown,
  Sparkles
} from 'lucide-react';

export function Sidebar({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tests', label: 'Tests', icon: TestTube2, badge: 16 },
    { id: 'knowledge', label: 'Product Knowledge', icon: Brain },
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <div className="logo">
          <img src="/logo.jpg" alt="Perceptr" className="logo-img" />
          <span className="logo-text">perceptr</span>
        </div>
        <div className="workspace-selector">
          <div className="workspace-info">
            <span className="workspace-name">ShopFlow</span>
            <span className="workspace-type text-mono">Production</span>
          </div>
          <ChevronDown size={16} className="workspace-chevron" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-section-label text-label">Main</span>
          {navItems.slice(0, 3).map((item) => (
            <NavItem
              key={item.id}
              item={item}
              isActive={currentPage === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </div>

        <div className="nav-section">
          <span className="nav-section-label text-label">Configuration</span>
          {navItems.slice(3).map((item) => (
            <NavItem
              key={item.id}
              item={item}
              isActive={currentPage === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </div>
      </nav>

      {/* AI Status */}
      <div className="sidebar-footer">
        <div className="ai-status">
          <div className="ai-status-indicator">
            <Sparkles size={16} />
            <span>Perceptr AI</span>
          </div>
          <div className="ai-status-badge">
            <span className="status-dot" />
            <span>Active</span>
          </div>
        </div>

        <div className="help-link">
          <HelpCircle size={16} />
          <span>Help & Support</span>
        </div>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          background: var(--color-surface);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
          z-index: var(--z-sticky);
        }

        .sidebar-header {
          padding: var(--space-4) var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-4);
        }

        .logo-img {
          width: 28px;
          height: 28px;
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          letter-spacing: var(--tracking-tight);
        }

        .workspace-selector {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .workspace-selector:hover {
          background: var(--color-bg-muted);
        }

        .workspace-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .workspace-name {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
        }

        .workspace-type {
          font-size: 10px;
          color: var(--color-text-muted);
        }

        .workspace-chevron {
          color: var(--color-text-muted);
        }

        .sidebar-nav {
          flex: 1;
          padding: var(--space-4);
          overflow-y: auto;
        }

        .nav-section {
          margin-bottom: var(--space-6);
        }

        .nav-section-label {
          display: block;
          padding: 0 var(--space-3);
          margin-bottom: var(--space-2);
          font-size: 10px;
        }

        .sidebar-footer {
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }

        .ai-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3);
          background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
          border: 1px solid var(--color-success-border);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-3);
        }

        .ai-status-indicator {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-success);
        }

        .ai-status-badge {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-success);
        }

        .ai-status-badge .status-dot {
          width: 6px;
          height: 6px;
          background: var(--color-success);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .help-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .help-link:hover {
          color: var(--color-text);
          background: var(--color-bg-subtle);
        }
      `}</style>
    </aside>
  );
}

function NavItem({ item, isActive, onClick }) {
  const Icon = item.icon;

  return (
    <motion.button
      className={`nav-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
    >
      <Icon size={18} />
      <span>{item.label}</span>
      {item.badge && <span className="nav-badge text-mono">{item.badge}</span>}

      <style>{`
        .nav-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          width: 100%;
          padding: var(--space-2) var(--space-3);
          font-family: var(--font-body);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-text-secondary);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .nav-item:hover {
          color: var(--color-text);
          background: var(--color-bg-subtle);
        }

        .nav-item.active {
          color: var(--color-text);
          background: var(--color-bg-muted);
        }

        .nav-item.active::before {
          content: '';
          position: absolute;
          left: 0;
          width: 3px;
          height: 24px;
          background: var(--color-accent);
          border-radius: 0 2px 2px 0;
        }

        .nav-badge {
          margin-left: auto;
          padding: 2px 8px;
          font-size: 10px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          color: var(--color-text-muted);
        }

        .nav-item.active .nav-badge {
          background: var(--color-accent);
          color: var(--color-text-inverse);
        }
      `}</style>
    </motion.button>
  );
}
