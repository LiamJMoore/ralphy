import './ConfigurationOptions.css';

const configOptions = [
  {
    name: 'output',
    type: 'string',
    default: '"dist"',
    description: 'Output directory for built files',
  },
  {
    name: 'port',
    type: 'number',
    default: '3000',
    description: 'Port for the development server',
  },
  {
    name: 'minify',
    type: 'boolean',
    default: 'true',
    description: 'Enable minification for production builds',
  },
  {
    name: 'sourcemap',
    type: 'boolean',
    default: 'false',
    description: 'Generate source maps for debugging',
  },
  {
    name: 'publicPath',
    type: 'string',
    default: '"/"',
    description: 'Base path for all assets',
  },
  {
    name: 'plugins',
    type: 'array',
    default: '[]',
    description: 'List of plugins to load',
  },
];

export const ConfigurationOptions: React.FC = () => {
  return (
    <section className="config">
      <div className="config-container">
        <h2 className="config-title">Configuration Options</h2>
        <p className="config-subtitle">
          Customize Ralphy to fit your project needs
        </p>
        <div className="config-example">
          <div className="config-file-header">
            <span className="config-file-name">ralphy.config.js</span>
          </div>
          <pre className="config-code">
{`module.exports = {
  output: 'dist',
  port: 3000,
  minify: true,
  sourcemap: false,
  publicPath: '/',
  plugins: []
}`}
          </pre>
        </div>
        <div className="config-table">
          <div className="config-table-header">
            <span>Option</span>
            <span>Type</span>
            <span>Default</span>
            <span>Description</span>
          </div>
          {configOptions.map((option) => (
            <div key={option.name} className="config-row">
              <code className="config-option-name">{option.name}</code>
              <span className="config-option-type">{option.type}</span>
              <code className="config-option-default">{option.default}</code>
              <span className="config-option-desc">{option.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
