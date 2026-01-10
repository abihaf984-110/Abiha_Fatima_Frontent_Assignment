// draggableNode.js

import './draggableNode.css';

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType };
      const element = event.currentTarget;
      element.classList.add('dragging');
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const onDragEnd = (event) => {
      const element = event.currentTarget;
      element.classList.remove('dragging');
    };
  
    return (
      <div
        className={`draggable-node draggable-node-${type}`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={onDragEnd}
        draggable
      >
        <span className="draggable-node-label">{label}</span>
      </div>
    );
  };
  