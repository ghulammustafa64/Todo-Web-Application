import TaskItem from './TaskItem';

function TaskList({ tasks, onDelete, onToggle, onEdit, onPriorityChange }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>✨ No tasks to show</p>
        <span>Add a new task to get started</span>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </div>
  );
}

export default TaskList;