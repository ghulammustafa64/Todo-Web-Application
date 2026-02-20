import { useState } from 'react';

function TaskInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      setError('Task cannot be empty');
      return;
    }

    if (inputValue.length > 100) {
      setError('Task is too long (max 100 characters)');
      return;
    }

    onAdd(inputValue);
    setInputValue('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <div className="input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setError('');
          }}
          placeholder="Write your next task..."
          className={error ? 'error' : ''}
        />
        <button type="submit">Add Task</button>
      </div>
      {error && <span className="error-message">{error}</span>}
    </form>
  );
}

export default TaskInput;