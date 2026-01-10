// textNode.js

import { useState, useEffect, useRef, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import './textNode.css';

/**
 * Extracts valid JavaScript variable names from {{ variableName }} patterns
 * @param {string} text - The text to parse
 * @returns {Array<string>} - Array of unique valid variable names
 */
const extractVariables = (text) => {
  if (!text) return [];
  
  // Match {{ variableName }} patterns
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const matches = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const variableName = match[1].trim();
    if (variableName && !matches.includes(variableName)) {
      matches.push(variableName);
    }
  }
  
  return matches;
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef(null);
  const nodeRef = useRef(null);
  
  const initialText = data?.text || '{{input}}';
  const [text, setText] = useState(initialText);
  const [nodeHeight, setNodeHeight] = useState(120);
  const [nodeWidth, setNodeWidth] = useState(250);

  // Sync with external data changes
  useEffect(() => {
    if (data?.text !== undefined && data.text !== text) {
      setText(data.text);
    }
  }, [data?.text]);

  // Extract variables from text
  const variables = useMemo(() => extractVariables(text), [text]);

  // Update store when text changes
  useEffect(() => {
    // Removed to prevent loop; store update now handled in handleTextChange
  }, [id, updateNodeField]);

  // Auto-resize textarea and node
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Use requestAnimationFrame to ensure DOM is updated
    requestAnimationFrame(() => {
      // Reset height to get accurate scrollHeight
      textarea.style.height = 'auto';
      
      // Calculate new dimensions based on content
      const scrollHeight = textarea.scrollHeight;
      
      // Set textarea height (with min/max constraints)
      const textareaHeight = Math.max(60, Math.min(scrollHeight, 300));
      textarea.style.height = `${textareaHeight}px`;
      
      // Calculate node width based on text content length
      // Approximate: ~8px per character, with min/max constraints
      const textLength = text.length;
      const estimatedWidth = Math.max(textLength * 8, 200);
      const calculatedWidth = Math.max(250, Math.min(estimatedWidth, 500));
      
      // Update node dimensions
      // Base height: header (30px) + label (20px) + padding (32px) + variables section (if present)
      const baseHeight = 82;
      const variablesSectionHeight = variables.length > 0 ? 40 : 0;
      const totalHeight = baseHeight + textareaHeight + variablesSectionHeight;
      
      setNodeHeight(totalHeight);
      setNodeWidth(calculatedWidth);
    });
  }, [text, variables.length]);

  const handleTextChange = (e) => {
    setText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  };

  // Calculate handle positions for multiple variables
  const getHandleStyle = (index, total) => {
    if (total === 1) {
      return { top: '50%' };
    }
    // Distribute handles evenly along the left side
    const spacing = 100 / (total + 1);
    return { top: `${spacing * (index + 1)}%` };
  };

  return (
    <div 
      ref={nodeRef}
      className="text-node" 
      style={{ 
        width: nodeWidth, 
        minHeight: nodeHeight,
        height: 'auto'
      }}
    >
      {/* Dynamic target handles for variables */}
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={getHandleStyle(index, variables.length)}
        />
      ))}

      {/* Node header */}
      <div className="text-node-header">
        Text
      </div>

      {/* Text field */}
      <div className="text-node-field">
        <label className="text-node-field-label">
          Text
        </label>
        <textarea
          ref={textareaRef}
          className="text-node-textarea"
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text or template (e.g., {{variableName}})"
          rows={3}
        />
        {variables.length > 0 && (
          <div className="text-node-variables">
            <span className="text-node-variables-label">Variables:</span>
            <div className="text-node-variables-list">
              {variables.map(variable => (
                <span key={variable} className="text-node-variable-tag">
                  {variable}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
}
