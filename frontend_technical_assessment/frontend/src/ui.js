// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { TransformNode } from './nodes/transformNode';
import { FilterNode } from './nodes/filterNode';
import { AggregatorNode } from './nodes/aggregatorNode';
import { ConverterNode } from './nodes/converterNode';
import { LoggerNode } from './nodes/loggerNode';
import { FormatterNode } from './nodes/formatterNode';
import { MergeNode } from './nodes/mergeNode';
import { DelayNode } from './nodes/delayNode';

import 'reactflow/dist/style.css';
import './ui.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  conditional: ConditionalNode,
  transform: TransformNode,
  filter: FilterNode,
  aggregator: AggregatorNode,
  converter: ConverterNode,
  logger: LoggerNode,
  formatter: FormatterNode,
  merge: MergeNode,
  delay: DelayNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, addNode, getNodeID]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    useEffect(() => {
        if (!reactFlowInstance) {
            return;
        }

        const fitToView = () => {
            reactFlowInstance.fitView({ padding: 0.2, duration: 300 });
        };

        fitToView();
        window.addEventListener('resize', fitToView);

        return () => {
            window.removeEventListener('resize', fitToView);
        };
    }, [reactFlowInstance, nodes, edges]);

    return (
        <div className="pipeline-ui-wrapper" ref={reactFlowWrapper}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                fitView
            >
                <Background 
                    color="#e2e8f0" 
                    gap={gridSize} 
                    size={1}
                    variant="dots"
                />
                <Controls 
                    className="react-flow-controls"
                    showInteractive={false}
                />
                <MiniMap 
                    className="react-flow-minimap"
                    nodeColor={(node) => {
                        const colorMap = {
                            customInput: '#10b981',
                            llm: '#6366f1',
                            customOutput: '#f59e0b',
                            text: '#8b5cf6',
                            conditional: '#ec4899',
                            transform: '#06b6d4',
                            filter: '#14b8a6',
                            aggregator: '#f97316',
                            converter: '#a855f7'
                        };
                        return colorMap[node.type] || '#64748b';
                    }}
                    maskColor="rgba(0, 0, 0, 0.1)"
                />
            </ReactFlow>
        </div>
    )
}
