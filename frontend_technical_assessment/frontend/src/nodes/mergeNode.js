// mergeNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      description="Combine multiple inputs"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input-a`,
          style: { top: '35%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input-b`,
          style: { top: '65%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-merged`
        }
      ]}
      fields={[
        {
          name: 'mergeStrategy',
          type: 'select',
          label: 'Strategy',
          defaultValue: 'zip',
          options: [
            { value: 'zip', label: 'Zip' },
            { value: 'concat', label: 'Concat' },
            { value: 'latest', label: 'Latest wins' }
          ]
        }
      ]}
      width={230}
    />
  );
};
