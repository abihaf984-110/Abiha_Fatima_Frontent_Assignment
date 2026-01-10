// transformNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const TransformNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      description="Apply transformation to data"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`
        }
      ]}
      fields={[
        {
          name: 'transformType',
          type: 'select',
          label: 'Transform Type',
          defaultValue: 'uppercase',
          options: [
            { value: 'uppercase', label: 'Uppercase' },
            { value: 'lowercase', label: 'Lowercase' },
            { value: 'trim', label: 'Trim' },
            { value: 'reverse', label: 'Reverse' },
            { value: 'custom', label: 'Custom Function' }
          ]
        },
        {
          name: 'customFunction',
          type: 'text',
          label: 'Custom Function',
          defaultValue: '',
          placeholder: 'function(x) { return x; }'
        }
      ]}
      width={240}
    />
  );
}

