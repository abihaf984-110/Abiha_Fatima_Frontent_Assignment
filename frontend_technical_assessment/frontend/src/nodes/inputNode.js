// inputNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  const defaultName = id.replace('customInput-', 'input_');
  
  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      handles={[
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-value`
        }
      ]}
      fields={[
        {
          name: 'inputName',
          type: 'text',
          label: 'Name',
          defaultValue: defaultName
        },
        {
          name: 'inputType',
          type: 'select',
          label: 'Type',
          defaultValue: 'Text',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' }
          ]
        }
      ]}
    />
  );
}
