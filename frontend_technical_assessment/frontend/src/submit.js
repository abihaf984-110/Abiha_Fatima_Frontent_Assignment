// submit.js

import { useState } from 'react';
import { useStore } from './store';
import './submit.css';

const API_URL = 'http://localhost:8000';

export const SubmitButton = ({ onResult }) => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        onResult(null, null, true); // Clear previous results, show loading

        try {
            // Prepare the pipeline data
            const pipelineData = {
                nodes: nodes.map(node => ({
                    id: node.id,
                    type: node.type,
                    data: node.data || {},
                    position: node.position || {}
                })),
                edges: edges.map(edge => ({
                    id: edge.id || '',
                    source: edge.source,
                    target: edge.target,
                    sourceHandle: edge.sourceHandle || '',
                    targetHandle: edge.targetHandle || ''
                }))
            };

            // Send to backend
            const response = await fetch(`${API_URL}/pipelines/parse`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipelineData)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            onResult(data, null, false); // Show results in panel

            // Also surface the summary immediately for the user
            window.alert(
                `Pipeline analysis complete:\n` +
                `• Nodes: ${data.num_nodes}\n` +
                `• Edges: ${data.num_edges}\n` +
                `• Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
            );
            
        } catch (err) {
            console.error('Error submitting pipeline:', err);
            const errorMessage = err.message || 'Failed to submit pipeline. Make sure the backend is running.';
            onResult(null, errorMessage, false); // Show error
            window.alert(`Pipeline analysis failed:\n${errorMessage}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="submit-container">
            <button 
                type="button" 
                className="submit-button"
                onClick={handleSubmit}
                disabled={isSubmitting}
            >
                <span className="submit-button-text">
                    {isSubmitting ? 'Analyzing...' : 'Analyze Pipeline'}
                </span>
                {!isSubmitting && (
                    <svg 
                        className="submit-button-icon" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                    >
                        <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M13 7l5 5m0 0l-5 5m5-5H6" 
                        />
                    </svg>
                )}
            </button>
        </div>
    );
}
