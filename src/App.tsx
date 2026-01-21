import { ThemeProvider } from './theme';
import { HeroSection } from './HeroSection';
import { FeatureHighlights } from './FeatureHighlights';
import { InstallSnippet } from './InstallSnippet';
import { DemoSection } from './DemoSection';
import { QuickStartGuide } from './QuickStartGuide';
import { CLICommandReference } from './CLICommandReference';
import { ConfigurationOptions } from './ConfigurationOptions';
import { ExamplesUseCases } from './ExamplesUseCases';
import { ThemeToggle } from './ThemeToggle';

function App() {
  return (
    <ThemeProvider defaultMode="dark">
      <div className="app">
        <header className="header">
          <div className="logo">Ralphy</div>
          <ThemeToggle />
        </header>
        <main>
          <HeroSection />
          <FeatureHighlights />
          <InstallSnippet />
          <DemoSection />
          <QuickStartGuide />
          <CLICommandReference />
          <ConfigurationOptions />
          <ExamplesUseCases />
        </main>
        <footer className="footer">
          <p>Built with Ralphy CLI</p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
