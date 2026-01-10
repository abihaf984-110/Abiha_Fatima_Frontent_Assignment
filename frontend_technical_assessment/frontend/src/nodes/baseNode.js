// baseNode.js
// Base abstraction for all pipeline nodes

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import './baseNode.css';

/**
 * BaseNode - A flexible, reusable component for creating pipeline nodes
 * 
 * @param {Object} props
 * @param {string} props.id - Unique node identifier
 * @param {Object} props.data - Node data from ReactFlow
 * @param {string} props.title - Node title/header
 * @param {string} props.description - Optional description text
 * @param {Array} props.handles - Array of handle configurations
 *   [{ type: 'target'|'source', position: Position, id: string, style?: object }]
 * @param {Array} props.fields - Array of field configurations
 *   [{ name: string, type: 'text'|'select'|'number', label: string, 
 *      options?: Array, defaultValue?: any, placeholder?: string }]
 * @param {Object} props.style - Optional custom container styles
 * @param {number} props.width - Optional node width (default: 200)
 * @param {number} props.height - Optional node height (default: 80)
 */
export const BaseNode = ({ 
  id, 
  data, 
  title, 
  description,
  handles = [], 
  fields = [],
  style = {},
  width = 200,
  height = 80
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  
  // Initialize all field values from data or defaults
  const initializeFieldValues = () => {
    const values = {};
    fields.forEach(field => {
      const storedValue = data?.[field.name];
      values[field.name] = storedValue !== undefined 
        ? storedValue 
        : (field.defaultValue !== undefined ? field.defaultValue : '');
    });
    return values;
  };

  // Single state object for all fields
  const [fieldValues, setFieldValues] = useState(initializeFieldValues);

  // Sync field changes to store
  const handleFieldChange = (fieldName, newValue) => {
    setFieldValues(prev => ({ ...prev, [fieldName]: newValue }));
    updateNodeField(id, fieldName, newValue);
  };

  // Render a field based on its configuration
  const renderField = (field) => {
    const fieldValue = fieldValues[field.name] ?? '';

    const commonProps = {
      value: fieldValue,
      onChange: (e) => handleFieldChange(field.name, e.target.value),
      placeholder: field.placeholder,
      className: 'base-node-input'
    };

    switch (field.type) {
      case 'select':
        return (
          <label key={field.name} className="base-node-field">
            <span className="base-node-field-label">{field.label}</span>
            <select {...commonProps} className="base-node-input base-node-select">
              {field.options?.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label || opt.value}
                </option>
              ))}
            </select>
          </label>
        );
      
      case 'number':
        return (
          <label key={field.name} className="base-node-field">
            <span className="base-node-field-label">{field.label}</span>
            <input 
              type="number" 
              {...commonProps}
              className="base-node-input base-node-number"
            />
          </label>
        );
      
      case 'text':
      default:
        return (
          <label key={field.name} className="base-node-field">
            <span className="base-node-field-label">{field.label}</span>
            <input 
              type="text" 
              {...commonProps}
            />
          </label>
        );
    }
  };

  const containerStyle = {
    width,
    minHeight: height,
    ...style
  };

  return (
    <div className="base-node" style={containerStyle}>
      {/* Render target handles (inputs) */}
      {handles
        .filter(h => h.type === 'target')
        .map(handle => (
          <Handle
            key={handle.id}
            type="target"
            position={handle.position || Position.Left}
            id={handle.id}
            style={handle.style || {}}
          />
        ))}

      {/* Node header */}
      <div className="base-node-header">
        {title}
      </div>

      {/* Optional description */}
      {description && (
        <div className="base-node-description">
          {description}
        </div>
      )}

      {/* Render fields */}
      <div className="base-node-fields">
        {fields.map(field => renderField(field))}
      </div>

      {/* Render source handles (outputs) */}
      {handles
        .filter(h => h.type === 'source')
        .map(handle => (
          <Handle
            key={handle.id}
            type="source"
            position={handle.position || Position.Right}
            id={handle.id}
            style={handle.style || {}}
          />
        ))}
    </div>
  );
};

