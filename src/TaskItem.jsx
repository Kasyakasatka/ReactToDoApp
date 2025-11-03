import React from 'react';

const TaskItem = React.memo(({ task, onToggle, onRemove }) => {
  const { id, name, isCompleted } = task;

  if (isCompleted) {
    return (
      <div className="task-item completed-item">
        <span className="task-name completed">{name}</span>
        <div className="actions">
          <button className="revert-button" onClick={() => onToggle(id)}>
            Revert
          </button>
          <button className="remove-button" onClick={() => onRemove(id)}>
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-item pending-item">
      <span className="task-name">{name}</span>
      <button className="complete-button" onClick={() => onToggle(id)}>
        Done
      </button>
    </div>
  );
});

export default TaskItem;