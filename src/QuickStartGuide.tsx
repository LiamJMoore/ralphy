import './QuickStartGuide.css';

const steps = [
  {
    number: 1,
    title: 'Install',
    description: 'Install Ralphy globally using npm or yarn',
    command: 'npm install -g ralphy',
  },
  {
    number: 2,
    title: 'Initialize',
    description: 'Create a new project with a single command',
    command: 'ralphy init my-project',
  },
  {
    number: 3,
    title: 'Develop',
    description: 'Start the development server with hot reload',
    command: 'ralphy start',
  },
  {
    number: 4,
    title: 'Deploy',
    description: 'Deploy to production when ready',
    command: 'ralphy deploy',
  },
];

export const QuickStartGuide: React.FC = () => {
  return (
    <section className="quickstart" id="docs">
      <div className="quickstart-container">
        <h2 className="quickstart-title">Quick Start Guide</h2>
        <p className="quickstart-subtitle">
          Get up and running in four simple steps
        </p>
        <div className="quickstart-steps">
          {steps.map((step) => (
            <div key={step.number} className="quickstart-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <code className="step-command">{step.command}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
