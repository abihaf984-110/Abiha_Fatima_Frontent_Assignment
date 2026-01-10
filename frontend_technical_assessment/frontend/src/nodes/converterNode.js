// converterNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const ConverterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Converter"
      description="Convert data between formats"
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
          name: 'fromFormat',
          type: 'select',
          label: 'From Format',
          defaultValue: 'json',
          options: [
            { value: 'json', label: 'JSON' },
            { value: 'xml', label: 'XML' },
            { value: 'csv', label: 'CSV' },
            { value: 'text', label: 'Text' },
            { value: 'number', label: 'Number' }
          ]
        },
        {
          name: 'toFormat',
          type: 'select',
          label: 'To Format',
          defaultValue: 'json',
          options: [
            { value: 'json', label: 'JSON' },
            { value: 'xml', label: 'XML' },
            { value: 'csv', label: 'CSV' },
            { value: 'text', label: 'Text' },
            { value: 'number', label: 'Number' }
          ]
        },
        {
          name: 'encoding',
          type: 'select',
          label: 'Encoding',
          defaultValue: 'utf8',
          options: [
            { value: 'utf8', label: 'UTF-8' },
            { value: 'ascii', label: 'ASCII' },
            { value: 'base64', label: 'Base64' }
          ]
        }
      ]}
      width={240}
      height={150}
    />
  );
}

