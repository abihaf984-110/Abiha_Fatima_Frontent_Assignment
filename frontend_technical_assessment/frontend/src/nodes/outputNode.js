// outputNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const defaultName = id.replace('customOutput-', 'output_');
  
  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value`
        }
      ]}
      fields={[
        {
          name: 'outputName',
          type: 'text',
          label: 'Name',
          defaultValue: defaultName
        },
        {
          name: 'outputType',
          type: 'select',
          label: 'Type',
          defaultValue: 'Text',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'Image' }
          ]
        }
      ]}
    />
  );
}
