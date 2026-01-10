// loggerNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LoggerNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Logger"
      description="Logs incoming data"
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
          name: 'logLevel',
          type: 'select',
          label: 'Level',
          defaultValue: 'info',
          options: [
            { value: 'debug', label: 'Debug' },
            { value: 'info', label: 'Info' },
            { value: 'warn', label: 'Warn' },
            { value: 'error', label: 'Error' }
          ]
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          defaultValue: 'Logger'
        }
      ]}
      width={220}
    />
  );
};
