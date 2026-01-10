// toolbar.js

import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <div className="toolbar-header">
                <h2 className="toolbar-title">Node Library</h2>
                <p className="toolbar-description">Drag nodes onto the canvas</p>
            </div>
            <div className="toolbar-content">
                <div className="toolbar-section">
                    <h3 className="toolbar-section-title">Core Nodes</h3>
                    <div className="toolbar-nodes">
                        <DraggableNode type='customInput' label='Input' />
                        <DraggableNode type='llm' label='LLM' />
                        <DraggableNode type='customOutput' label='Output' />
                        <DraggableNode type='text' label='Text' />
                        <DraggableNode type='logger' label='Logger' />
                        <DraggableNode type='formatter' label='Formatter' />
                        <DraggableNode type='merge' label='Merge' />
                        <DraggableNode type='delay' label='Delay' />
                    </div>
                </div>
                <div className="toolbar-section">
                    <h3 className="toolbar-section-title">Processing Nodes</h3>
                    <div className="toolbar-nodes">
                        <DraggableNode type='conditional' label='Conditional' />
                        <DraggableNode type='transform' label='Transform' />
                        <DraggableNode type='filter' label='Filter' />
                        <DraggableNode type='aggregator' label='Aggregator' />
                        <DraggableNode type='converter' label='Converter' />
                    </div>
                </div>
            </div>
        </div>
    );
};
