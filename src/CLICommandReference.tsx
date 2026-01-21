import './CLICommandReference.css';

const commands = [
  {
    name: 'init',
    usage: 'ralphy init <project-name>',
    description: 'Create a new Ralphy project with the specified name',
    flags: ['--template <name>', '--typescript', '--no-git'],
  },
  {
    name: 'start',
    usage: 'ralphy start',
    description: 'Start the development server with hot reload',
    flags: ['--port <number>', '--host <host>', '--open'],
  },
  {
    name: 'build',
    usage: 'ralphy build',
    description: 'Build the project for production',
    flags: ['--minify', '--sourcemap', '--analyze'],
  },
  {
    name: 'deploy',
    usage: 'ralphy deploy',
    description: 'Deploy your project to the configured cloud provider',
    flags: ['--env <environment>', '--preview', '--force'],
  },
  {
    name: 'test',
    usage: 'ralphy test',
    description: 'Run the test suite',
    flags: ['--watch', '--coverage', '--ci'],
  },
];

export const CLICommandReference: React.FC = () => {
  return (
    <section className="cli-reference">
      <div className="cli-container">
        <h2 className="cli-title">CLI Command Reference</h2>
        <p className="cli-subtitle">
          Complete list of available commands and their options
        </p>
        <div className="cli-commands">
          {commands.map((cmd) => (
            <div key={cmd.name} className="cli-command">
              <div className="cli-command-header">
                <code className="cli-command-name">{cmd.name}</code>
                <code className="cli-command-usage">{cmd.usage}</code>
              </div>
              <p className="cli-command-description">{cmd.description}</p>
              <div className="cli-command-flags">
                {cmd.flags.map((flag) => (
                  <code key={flag} className="cli-flag">{flag}</code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
