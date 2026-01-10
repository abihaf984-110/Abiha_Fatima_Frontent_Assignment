// filterNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      description="Filter data based on criteria"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-filtered`
        }
      ]}
      fields={[
        {
          name: 'filterCriteria',
          type: 'text',
          label: 'Filter Criteria',
          defaultValue: '',
          placeholder: 'Enter filter expression'
        },
        {
          name: 'matchType',
          type: 'select',
          label: 'Match Type',
          defaultValue: 'all',
          options: [
            { value: 'all', label: 'Match All' },
            { value: 'any', label: 'Match Any' },
            { value: 'none', label: 'Match None' }
          ]
        },
        {
          name: 'caseSensitive',
          type: 'select',
          label: 'Case Sensitive',
          defaultValue: 'false',
          options: [
            { value: 'true', label: 'Yes' },
            { value: 'false', label: 'No' }
          ]
        }
      ]}
      width={240}
      height={140}
    />
  );
}

