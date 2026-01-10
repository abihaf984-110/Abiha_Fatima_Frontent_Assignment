// delayNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const DelayNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Delay"
      description="Pause signal for a duration"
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
          name: 'delayMs',
          type: 'number',
          label: 'Delay (ms)',
          defaultValue: 1000,
          placeholder: 'Enter milliseconds'
        }
      ]}
      width={200}
    />
  );
};
