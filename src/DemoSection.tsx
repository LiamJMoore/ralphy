import './DemoSection.css';

export const DemoSection: React.FC = () => {
  return (
    <section className="demo" id="demo">
      <div className="demo-container">
        <h2 className="demo-title">See It In Action</h2>
        <p className="demo-subtitle">
          Watch how Ralphy streamlines your development workflow
        </p>
        <div className="demo-terminal">
          <div className="demo-terminal-header">
            <div className="demo-terminal-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="demo-terminal-title">Terminal</span>
          </div>
          <div className="demo-terminal-content">
            <div className="demo-line">
              <span className="demo-prompt">$</span>
              <span className="demo-command">ralphy init my-app</span>
            </div>
            <div className="demo-output">
              Creating new project...
            </div>
            <div className="demo-output success">
              Project created successfully!
            </div>
            <div className="demo-line">
              <span className="demo-prompt">$</span>
              <span className="demo-command">cd my-app && ralphy start</span>
            </div>
            <div className="demo-output">
              Starting development server...
            </div>
            <div className="demo-output success">
              Server running at http://localhost:3000
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
