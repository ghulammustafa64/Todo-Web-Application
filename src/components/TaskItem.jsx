import { useState } from 'react';

function TaskItem({ task, onDelete, onToggle, onEdit, onPriorityChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);
  const [showDetails, setShowDetails] = useState(false);

  const priorities = {
    low: { color: '#28a745', label: 'Low' },
    medium: { color: '#ffc107', label: 'Medium' },
    high: { color: '#dc3545', label: 'High' }
  };

  const handleSave = () => {
    if (editValue.trim() && editValue.length <= 100) {
      onEdit(task.id, editValue.trim());
      setIsEditing(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />

        {isEditing ? (
          <div className="edit-mode">
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              maxLength={100}
              autoFocus
            />
            <div className="edit-actions">
              <button onClick={handleSave} className="save-btn">Save</button>
              <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="task-content">
            <span className="task-text">{task.text}</span>
            <span className="task-meta">
              <span className="task-time">{formatDate(task.createdAt)}</span>
              <select 
                value={task.priority}
                onChange={(e) => onPriorityChange(task.id, e.target.value)}
                className="priority-select"
                style={{ backgroundColor: priorities[task.priority].color + '20' }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </span>
          </div>
        )}

        <div className="task-actions">
          {!isEditing && (
            <button onClick={() => setShowDetails(!showDetails)} className="details-btn">
              {showDetails ? '▲' : '▼'}
            </button>
          )}
          {!isEditing && (
            <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
          )}
          <button onClick={() => onDelete(task.id)} className="delete-btn">Delete</button>
        </div>
      </div>

      {showDetails && !isEditing && (
        <div className="task-details">
          <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
          <p>ID: {task.id.slice(0, 8)}</p>
        </div>
      )}
    </div>
  );
}

export default TaskItem;