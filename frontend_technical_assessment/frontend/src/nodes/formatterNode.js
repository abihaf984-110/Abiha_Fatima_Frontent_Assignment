// formatterNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const FormatterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Formatter"
      description="Transform payload presentation"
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
          name: 'formatType',
          type: 'select',
          label: 'Format',
          defaultValue: 'json',
          options: [
            { value: 'json', label: 'JSON' },
            { value: 'yaml', label: 'YAML' },
            { value: 'xml', label: 'XML' },
            { value: 'markdown', label: 'Markdown' }
          ]
        },
        {
          name: 'prettyPrint',
          type: 'select',
          label: 'Pretty Print',
          defaultValue: 'true',
          options: [
            { value: 'true', label: 'Enabled' },
            { value: 'false', label: 'Disabled' }
          ]
        }
      ]}
      width={230}
    />
  );
};
