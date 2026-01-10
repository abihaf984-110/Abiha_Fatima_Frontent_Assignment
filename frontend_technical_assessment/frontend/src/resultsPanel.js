// resultsPanel.js

import './resultsPanel.css';

export const ResultsPanel = ({ result, error, isSubmitting }) => {
    if (isSubmitting) {
        return (
            <div className="results-panel">
                <div className="results-panel-header">
                    <h3>Pipeline Analysis</h3>
                </div>
                <div className="results-panel-content">
                    <div className="results-loading">
                        <div className="results-spinner"></div>
                        <p>Analyzing pipeline...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="results-panel">
                <div className="results-panel-header">
                    <h3>Pipeline Analysis</h3>
                </div>
                <div className="results-panel-content">
                    <div className="results-error">
                        <span className="results-error-icon">⚠️</span>
                        <p className="results-error-message">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="results-panel">
                <div className="results-panel-header">
                    <h3>Pipeline Analysis</h3>
                </div>
                <div className="results-panel-content">
                    <div className="results-empty">
                        <p>Click "Submit Pipeline" to analyze your pipeline</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="results-panel">
            <div className="results-panel-header">
                <h3>Pipeline Analysis</h3>
            </div>
            <div className="results-panel-content">
                <div className="results-stats">
                    <div className="results-stat-item">
                        <div className="results-stat-label">Number of Nodes</div>
                        <div className="results-stat-value">{result.num_nodes}</div>
                    </div>
                    <div className="results-stat-item">
                        <div className="results-stat-label">Number of Edges</div>
                        <div className="results-stat-value">{result.num_edges}</div>
                    </div>
                    <div className="results-stat-item">
                        <div className="results-stat-label">Is DAG</div>
                        <div className={`results-stat-value ${result.is_dag ? 'results-stat-success' : 'results-stat-error'}`}>
                            {result.is_dag ? 'Yes ✓' : 'No ✗'}
                        </div>
                        <div className="results-stat-description">
                            {result.is_dag 
                                ? 'Valid Directed Acyclic Graph' 
                                : 'Contains cycles - not a valid DAG'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

