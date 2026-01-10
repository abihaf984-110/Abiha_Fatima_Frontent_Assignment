// conditionalNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const ConditionalNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Conditional"
      description="Branch logic based on condition"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-true`,
          style: { top: '30%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-false`,
          style: { top: '70%' }
        }
      ]}
      fields={[
        {
          name: 'condition',
          type: 'text',
          label: 'Condition',
          defaultValue: 'value > 0',
          placeholder: 'Enter condition expression'
        },
        {
          name: 'operator',
          type: 'select',
          label: 'Operator',
          defaultValue: 'greater_than',
          options: [
            { value: 'greater_than', label: 'Greater Than' },
            { value: 'less_than', label: 'Less Than' },
            { value: 'equals', label: 'Equals' },
            { value: 'contains', label: 'Contains' }
          ]
        }
      ]}
      width={220}
      height={120}
    />
  );
}

