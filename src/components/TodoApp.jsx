import React, { useState } from 'react';
import './TodoApp.css';

const todayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date)) return '';
    return date.toLocaleString('uk-UA',{
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
};

export default function TodoApp() {
    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState('');
    const [dateInput, setDateInput] = useState('');

    const addTask = () => {
        if (!taskInput.trim()) return;

        const taskDate = dateInput ? new Date(dateInput).toISOString() : new Date().toISOString();

        if (new Date(taskDate) < new Date(new Date().setHours(0, 0, 0, 0))) {
            alert('Incorrect date. Try again.');
            return;
        }

        setTasks([
            ...tasks,
            {
                text: taskInput,
                date: taskDate,
                done: false,
            },
        ]);
        setTaskInput('');
        setDateInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') addTask();
    };

    const toggleDone = (index) => {
        const updated = [...tasks];
        updated[index].done = !updated[index].done;
        setTasks(updated);
    };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    return (
        <div className="todo-app">
            <div className="todo-list-container">
                <h3>TODO list</h3>
                <div className="input-row">
                    <input
                        type="text"
                        placeholder="Input task"
                        value={taskInput}
                        onChange={(e) => setTaskInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="task-input"
                    />
                    <input
                        type="date"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        min={new Date().toISOString().slice(0, 16)}
                        onKeyDown={handleKeyDown}
                        className="date-input"
                    />
                    <button className="add-btn" onClick={addTask}>ADD task</button>
                </div>

                <ul className="todo-list">
                    {tasks.map((task, i) => (
                        <li key={i} className={`todo-item ${task.done ? 'done' : ''}`}>
                            <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => toggleDone(i)}
                                className="checkbox"
                            />
                            <div className="task-content">
                                <span className="task-text">{task.text}</span>
                                <span className="task-date">{formatDate(task.date)}</span>
                            </div>
                            <button className="delete-btn" onClick={() => deleteTask(i)}>delete</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
