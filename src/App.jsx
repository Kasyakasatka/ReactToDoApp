import React, { useState } from 'react';
import './App.css';

let nextId = 0;

function App() {
    const [taskText, setTaskText] = useState('');
    const [tasks, setTasks] = useState([]);

    const handleAddTask = () => {
        if (taskText.trim() === '') {
            return;
        }

        setTasks([
            ...tasks,
            { id: nextId++, name: taskText.trim(), isCompleted: false }
        ]);

        setTaskText('');
    };

    const handleToggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
        ));
    };

    const handleRemoveTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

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
                                <div key={task.id} className="task-item pending-item">
                                    <span className="task-name">{task.name}</span>
                                    <button
                                        className="complete-button"
                                        onClick={() => handleToggleTask(task.id)}
                                    >
                                        Done
                                    </button>
                                </div>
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
                                <div key={task.id} className="task-item completed-item">
                                    <span className="task-name completed">{task.name}</span>
                                    <div className="actions">
                                        <button
                                            className="revert-button"
                                            onClick={() => handleToggleTask(task.id)}
                                        >
                                            Revert
                                        </button>
                                        <button
                                            className="remove-button"
                                            onClick={() => handleRemoveTask(task.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;