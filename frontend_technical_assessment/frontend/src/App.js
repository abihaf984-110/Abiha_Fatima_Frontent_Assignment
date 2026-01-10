import { useState } from 'react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ResultsPanel } from './resultsPanel';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleResult = (data, err, submitting) => {
    setResult(data);
    setError(err);
    setIsSubmitting(submitting);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Pipeline Builder</h1>
          <p className="app-subtitle">Drag and drop nodes to build your pipeline</p>
        </div>
      </header>
      <div className="app-body">
        <aside className="toolbar-container">
          <PipelineToolbar />
        </aside>
        <main className="canvas-container">
          <PipelineUI />
        </main>
        <aside className="results-container">
          <ResultsPanel result={result} error={error} isSubmitting={isSubmitting} />
        </aside>
      </div>
      <footer className="app-footer">
        <SubmitButton onResult={handleResult} />
      </footer>
    </div>
  );
}

export default App;
