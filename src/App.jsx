import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import TaskItem from './TaskItem';

let nextId = 0;

function App() {
  const [taskText, setTaskText] = useState('');
  
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      if (parsedTasks.length > 0) {
        nextId = Math.max(...parsedTasks.map(t => t.id)) + 1;
      }
      return parsedTasks;
    }
    return [];
  });
  
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = useCallback(() => {
    if (taskText.trim() === '') {
      return;
    }

    setTasks(prevTasks => [
      ...prevTasks,
      { id: nextId++, name: taskText.trim(), isCompleted: false }
    ]);
    
    setTaskText('');
  }, [taskText]); 

  const handleToggleTask = useCallback((id) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  }, []); 

  const handleRemoveTask = useCallback((id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []); 
  
  const pendingTasks = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);

  return (
    <div className="app-container">
      <h1>To-Do List Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter new task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleAddTask();
            }
          }}
        />
        <button onClick={handleAddTask}>
          Add Task
        </button>
      </div>

      <div className="columns-container">
        
        <div className="column pending-column">
          <h2>Pending Tasks ({pendingTasks.length})</h2>
          <div className="task-list">
            {pendingTasks.length === 0 ? (
              <p className="empty-message">No pending tasks.</p>
            ) : (
              pendingTasks.map((task) => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={handleToggleTask} 
                  onRemove={handleRemoveTask} 
                />
              ))
            )}
          </div>
        </div>

        <div className="column completed-column">
          <h2>Completed Tasks ({completedTasks.length})</h2>
          <div className="task-list">
            {completedTasks.length === 0 ? (
              <p className="empty-message">No completed tasks.</p>
            ) : (
              completedTasks.map((task) => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={handleToggleTask} 
                  onRemove={handleRemoveTask} 
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;