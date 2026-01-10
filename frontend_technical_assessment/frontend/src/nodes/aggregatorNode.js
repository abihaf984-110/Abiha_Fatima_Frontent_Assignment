// aggregatorNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const AggregatorNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Aggregator"
      description="Aggregate multiple inputs"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input1`,
          style: { top: '25%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input2`,
          style: { top: '50%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input3`,
          style: { top: '75%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-aggregated`
        }
      ]}
      fields={[
        {
          name: 'aggregationType',
          type: 'select',
          label: 'Aggregation Type',
          defaultValue: 'concat',
          options: [
            { value: 'concat', label: 'Concatenate' },
            { value: 'sum', label: 'Sum' },
            { value: 'average', label: 'Average' },
            { value: 'max', label: 'Maximum' },
            { value: 'min', label: 'Minimum' },
            { value: 'merge', label: 'Merge Objects' }
          ]
        },
        {
          name: 'separator',
          type: 'text',
          label: 'Separator',
          defaultValue: ', ',
          placeholder: 'Separator for concatenation'
        }
      ]}
      width={240}
      height={160}
    />
  );
}

