import { useState } from 'react';
import './InstallSnippet.css';

export const InstallSnippet: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const command = 'npm install -g ralphy';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="install" id="install">
      <div className="install-container">
        <h2 className="install-title">Get Started in Seconds</h2>
        <p className="install-subtitle">
          Install Ralphy globally with a single command
        </p>
        <div className="install-snippet">
          <code className="install-command">{command}</code>
          <button
            className="install-copy"
            onClick={handleCopy}
            aria-label="Copy to clipboard"
          >
            {copied ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
        <div className="install-alt">
          <span>Or use yarn:</span>
          <code>yarn global add ralphy</code>
        </div>
      </div>
    </section>
  );
};
