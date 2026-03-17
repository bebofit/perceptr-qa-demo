import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  FileCode,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  Zap,
  Brain,
  GitBranch,
  FileText,
  Search,
  Code,
  Play,
  BarChart3,
  X
} from 'lucide-react';

export function TestSimulation({ ticket, isOpen, onClose, onComplete }) {
  const [stage, setStage] = useState('idle');
  const [analysisSteps, setAnalysisSteps] = useState([]);
  const [codeLines, setCodeLines] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [progress, setProgress] = useState(0);

  const stages = [
    { id: 'analyzing', label: 'Analyzing Context', icon: Brain, duration: 3000 },
    { id: 'understanding', label: 'Understanding Requirements', icon: Search, duration: 2500 },
    { id: 'mapping', label: 'Mapping Code Changes', icon: GitBranch, duration: 2000 },
    { id: 'generating', label: 'Generating Tests', icon: Code, duration: 3500 },
    { id: 'running', label: 'Running Tests', icon: Play, duration: 4000 },
    { id: 'reporting', label: 'Generating Report', icon: BarChart3, duration: 1500 },
  ];

  const analysisItems = [
    { text: 'Reading Jira ticket description...', type: 'context' },
    { text: `Extracted ${ticket?.acceptanceCriteria?.length || 4} acceptance criteria`, type: 'success' },
    { text: 'Scanning linked code changes...', type: 'context' },
    { text: `Found ${ticket?.codeChanges?.length || 3} modified files`, type: 'success' },
    { text: 'Identifying component boundaries...', type: 'context' },
    { text: 'Mapping user flows and interactions...', type: 'context' },
    { text: `Detected ${ticket?.relatedTickets?.length || 2} related tickets`, type: 'info' },
    { text: 'Building test scenario graph...', type: 'context' },
  ];

  const resetSimulation = useCallback(() => {
    setStage('idle');
    setAnalysisSteps([]);
    setCodeLines([]);
    setTestResults([]);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!isOpen || !ticket) {
      resetSimulation();
      return;
    }

    // Start simulation
    setStage('analyzing');
    let currentProgress = 0;
    const totalDuration = stages.reduce((acc, s) => acc + s.duration, 0);

    // Analysis steps animation
    analysisItems.forEach((item, index) => {
      setTimeout(() => {
        setAnalysisSteps(prev => [...prev, item]);
      }, index * 400);
    });

    // Progress through stages
    let stageIndex = 0;
    let elapsed = 0;

    stages.forEach((s, i) => {
      setTimeout(() => {
        setStage(s.id);
        stageIndex = i;
      }, elapsed);
      elapsed += s.duration;
    });

    // Code generation animation
    setTimeout(() => {
      const lines = [
        `describe('${ticket.title}', () => {`,
        `  beforeEach(async () => {`,
        `    await page.goto('/settings');`,
        `    await page.waitForSelector('[data-testid="settings-panel"]');`,
        `  });`,
        ``,
        ...ticket.tests.slice(0, 3).map(t =>
          `  it('${t.name}', async () => {`
        ),
        `    // Auto-generated assertions`,
        `    await expect(element).toBeVisible();`,
        `    await expect(value).toBe(expected);`,
        `  });`,
        `});`,
      ];

      lines.forEach((line, i) => {
        setTimeout(() => {
          setCodeLines(prev => [...prev, line]);
        }, i * 150);
      });
    }, stages[0].duration + stages[1].duration + stages[2].duration);

    // Test results animation
    setTimeout(() => {
      ticket.tests.forEach((test, i) => {
        setTimeout(() => {
          setTestResults(prev => [...prev, { ...test, running: true }]);
          setTimeout(() => {
            setTestResults(prev =>
              prev.map((t, idx) => idx === i ? { ...t, running: false } : t)
            );
          }, 600);
        }, i * 800);
      });
    }, totalDuration - stages[stages.length - 1].duration - stages[stages.length - 2].duration);

    // Progress animation
    const progressInterval = setInterval(() => {
      currentProgress += 2;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
      }
      setProgress(currentProgress);
    }, totalDuration / 50);

    // Complete
    setTimeout(() => {
      setStage('complete');
      onComplete?.(ticket);
    }, totalDuration + 500);

    return () => {
      clearInterval(progressInterval);
    };
  }, [isOpen, ticket]);

  if (!isOpen) return null;

  const currentStageIndex = stages.findIndex(s => s.id === stage);
  const CurrentIcon = stages[currentStageIndex]?.icon || Sparkles;

  return (
    <motion.div
      className="simulation-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="simulation-modal"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
      >
        {/* Header */}
        <div className="simulation-header">
          <div className="header-left">
            <div className="ai-badge">
              <Sparkles size={16} />
              <span>Perceptr AI</span>
            </div>
            <span className="ticket-ref text-mono">{ticket?.id}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Progress */}
        <div className="simulation-progress">
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="stage-indicators">
            {stages.map((s, i) => {
              const StageIcon = s.icon;
              const isPast = currentStageIndex > i;
              const isCurrent = currentStageIndex === i;

              return (
                <div
                  key={s.id}
                  className={`stage-indicator ${isPast ? 'past' : ''} ${isCurrent ? 'current' : ''}`}
                >
                  <div className="indicator-icon">
                    {isPast ? (
                      <CheckCircle size={14} />
                    ) : isCurrent ? (
                      <Loader2 size={14} className="spinning" />
                    ) : (
                      <StageIcon size={14} />
                    )}
                  </div>
                  <span>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="simulation-content">
          {/* Analysis Panel */}
          <div className="simulation-panel analysis-panel">
            <div className="panel-header">
              <Brain size={16} />
              <span>Context Analysis</span>
            </div>
            <div className="analysis-log">
              <AnimatePresence>
                {analysisSteps.map((step, i) => (
                  <motion.div
                    key={i}
                    className={`log-item ${step.type}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step.type === 'success' ? (
                      <CheckCircle size={12} />
                    ) : step.type === 'info' ? (
                      <Zap size={12} />
                    ) : (
                      <Loader2 size={12} className="spinning" />
                    )}
                    <span>{step.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Code Generation Panel */}
          <div className="simulation-panel code-panel">
            <div className="panel-header">
              <Code size={16} />
              <span>Test Generation</span>
              <span className="file-name text-mono">{ticket?.id.toLowerCase()}.spec.ts</span>
            </div>
            <div className="code-output">
              <pre>
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    className="code-line"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="line-number">{i + 1}</span>
                    <span className="line-content">{line}</span>
                  </motion.div>
                ))}
                {stage === 'generating' && <span className="cursor">|</span>}
              </pre>
            </div>
          </div>

          {/* Test Execution Panel */}
          <div className="simulation-panel results-panel">
            <div className="panel-header">
              <Play size={16} />
              <span>Test Execution</span>
              {testResults.length > 0 && (
                <span className="results-count">
                  {testResults.filter(t => !t.running && t.status === 'passed').length}/
                  {testResults.filter(t => !t.running).length} passed
                </span>
              )}
            </div>
            <div className="results-list">
              <AnimatePresence>
                {testResults.map((test, i) => (
                  <motion.div
                    key={i}
                    className={`result-item ${test.running ? 'running' : test.status}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="result-status">
                      {test.running ? (
                        <Loader2 size={14} className="spinning" />
                      ) : test.status === 'passed' ? (
                        <CheckCircle size={14} />
                      ) : (
                        <XCircle size={14} />
                      )}
                    </div>
                    <span className="result-name text-mono">{test.name}</span>
                    {!test.running && (
                      <span className="result-duration text-mono">{test.duration}s</span>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="simulation-footer">
          {stage === 'complete' ? (
            <motion.div
              className="complete-message"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle size={20} />
              <span>Test generation complete!</span>
              <button className="btn btn-primary" onClick={onClose}>
                View Report
              </button>
            </motion.div>
          ) : (
            <div className="current-stage">
              <CurrentIcon size={18} className={stage !== 'complete' ? 'spinning' : ''} />
              <span>{stages[currentStageIndex]?.label || 'Processing'}...</span>
            </div>
          )}
        </div>
      </motion.div>

      <style>{`
        .simulation-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: var(--z-modal);
          padding: var(--space-8);
        }

        .simulation-modal {
          width: 100%;
          max-width: 1200px;
          max-height: 90vh;
          background: var(--color-surface);
          border-radius: var(--radius-xl);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .simulation-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--color-border);
          background: var(--color-bg-subtle);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .ai-badge {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: #92400e;
        }

        .ai-badge svg {
          color: #f59e0b;
        }

        .ticket-ref {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          padding: var(--space-1) var(--space-3);
          background: var(--color-bg-muted);
          border-radius: var(--radius-md);
        }

        .close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          color: var(--color-text-muted);
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .close-btn:hover {
          background: var(--color-bg-muted);
          color: var(--color-text);
        }

        .simulation-progress {
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--color-border);
        }

        .progress-bar {
          height: 4px;
          background: var(--color-bg-muted);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-4);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--color-success), var(--color-info));
          border-radius: var(--radius-full);
        }

        .stage-indicators {
          display: flex;
          justify-content: space-between;
        }

        .stage-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          transition: all var(--transition-fast);
        }

        .stage-indicator.current {
          color: var(--color-info);
        }

        .stage-indicator.past {
          color: var(--color-success);
        }

        .indicator-icon {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg-muted);
          border-radius: 50%;
          transition: all var(--transition-fast);
        }

        .stage-indicator.current .indicator-icon {
          background: var(--color-info-bg);
          color: var(--color-info);
        }

        .stage-indicator.past .indicator-icon {
          background: var(--color-success-bg);
          color: var(--color-success);
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .simulation-content {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1.5fr 1fr;
          gap: var(--space-4);
          padding: var(--space-4);
          overflow: hidden;
          min-height: 400px;
        }

        .simulation-panel {
          display: flex;
          flex-direction: column;
          background: var(--color-bg-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .panel-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-muted);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
        }

        .panel-header .file-name {
          margin-left: auto;
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .panel-header .results-count {
          margin-left: auto;
          font-size: var(--text-xs);
          color: var(--color-success);
        }

        .analysis-log {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-3);
        }

        .log-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-text-secondary);
          border-radius: var(--radius-sm);
          margin-bottom: var(--space-1);
        }

        .log-item.success {
          background: var(--color-success-bg);
          color: var(--color-success);
        }

        .log-item.info {
          background: var(--color-info-bg);
          color: var(--color-info);
        }

        .code-output {
          flex: 1;
          overflow: auto;
          background: #1a1a1a;
          padding: var(--space-3);
        }

        .code-output pre {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.6;
        }

        .code-line {
          display: flex;
          gap: var(--space-3);
        }

        .line-number {
          color: #525252;
          user-select: none;
          width: 20px;
          text-align: right;
        }

        .line-content {
          color: #a5d6ff;
        }

        .cursor {
          animation: blink 1s infinite;
          color: #fff;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .results-list {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-3);
        }

        .result-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2);
          border-radius: var(--radius-sm);
          margin-bottom: var(--space-1);
          font-size: var(--text-xs);
        }

        .result-item.running {
          background: var(--color-info-bg);
        }

        .result-item.running .result-status {
          color: var(--color-info);
        }

        .result-item.passed {
          background: var(--color-success-bg);
        }

        .result-item.passed .result-status {
          color: var(--color-success);
        }

        .result-item.failed {
          background: var(--color-error-bg);
        }

        .result-item.failed .result-status {
          color: var(--color-error);
        }

        .result-name {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .result-duration {
          color: var(--color-text-muted);
        }

        .simulation-footer {
          padding: var(--space-4) var(--space-5);
          border-top: 1px solid var(--color-border);
          background: var(--color-bg-subtle);
        }

        .current-stage {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .complete-message {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          color: var(--color-success);
        }

        .complete-message .btn {
          margin-left: auto;
        }
      `}</style>
    </motion.div>
  );
}
