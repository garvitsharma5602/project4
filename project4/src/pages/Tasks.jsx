import React, { useState } from 'react';
import { Plus, ChevronRight, ChevronLeft, Trash2, ShieldAlert, Check, X } from 'lucide-react';
import './Tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Draft wireframes', description: 'Create mobile and desktop wireframe drafts for review.', column: 'todo', priority: 'Medium' },
    { id: 2, title: 'Schema Migration', description: 'Draft SQL scripts for index tables migration.', column: 'todo', priority: 'High' },
    { id: 3, title: 'Implement login page', description: 'Build login layout and validation in React.', column: 'progress', priority: 'High' },
    { id: 4, title: 'Stripe API Webhooks', description: 'Implement stripe checkout validation webhook triggers.', column: 'review', priority: 'Medium' },
    { id: 5, title: 'Kickoff slides creation', description: 'Establish deck structures for Acme pitch.', column: 'done', priority: 'Low' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  const columns = [
    { id: 'todo', title: 'To Do', color: 'var(--info)' },
    { id: 'progress', title: 'In Progress', color: 'var(--accent)' },
    { id: 'review', title: 'Under Review', color: 'var(--warning)' },
    { id: 'done', title: 'Completed', color: 'var(--success)' },
  ];

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title) {
      alert('Task Title is required!');
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description: description || 'No details provided.',
      column: 'todo',
      priority
    };

    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    setPriority('Medium');
  };

  // Move task to next column stage
  const moveTask = (id, direction) => {
    const columnOrder = ['todo', 'progress', 'review', 'done'];
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const currIndex = columnOrder.indexOf(t.column);
        let nextIndex = currIndex + direction;
        if (nextIndex >= 0 && nextIndex < columnOrder.length) {
          return { ...t, column: columnOrder[nextIndex] };
        }
      }
      return t;
    }));
  };

  const deleteTask = (id) => {
    if (window.confirm('Delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="tasks-container">
      {/* Board actions */}
      <div className="tasks-action-header">
        <div className="board-info">
          <h2>Task Board</h2>
          <p>Organize, track, and complete your project sprints.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          <span>Create Task</span>
        </button>
      </div>

      {/* Kanban Board Grid */}
      <div className="kanban-board">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.column === col.id);
          return (
            <div key={col.id} className="kanban-column card">
              <div className="column-header" style={{ borderTopColor: col.color }}>
                <div className="column-title-wrapper">
                  <span className="column-dot" style={{ backgroundColor: col.color }}></span>
                  <h3>{col.title}</h3>
                </div>
                <span className="badge badge-accent card-count">{colTasks.length}</span>
              </div>

              <div className="column-tasks-list">
                {colTasks.map(task => (
                  <div key={task.id} className="task-card card glass-card animate-fade-in">
                    <div className="task-card-header">
                      <span className={`badge ${
                        task.priority === 'High' ? 'badge-danger' :
                        task.priority === 'Medium' ? 'badge-warning' : 'badge-info'
                      } priority-tag`}>
                        {task.priority} Priority
                      </span>
                      
                      <button className="delete-task-btn" onClick={() => deleteTask(task.id)} title="Delete Task">
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <h4>{task.title}</h4>
                    <p>{task.description}</p>

                    <div className="task-card-actions">
                      {task.column !== 'todo' ? (
                        <button 
                          className="btn-icon task-move-btn" 
                          onClick={() => moveTask(task.id, -1)}
                          title="Move Back"
                        >
                          <ChevronLeft size={16} />
                        </button>
                      ) : <div className="placeholder-btn"></div>}

                      {task.column !== 'done' ? (
                        <button 
                          className="btn-icon task-move-btn" 
                          onClick={() => moveTask(task.id, 1)}
                          title="Move Forward"
                        >
                          <ChevronRight size={16} />
                        </button>
                      ) : <div className="placeholder-btn"></div>}
                    </div>
                  </div>
                ))}

                {colTasks.length === 0 && (
                  <div className="empty-column-state">
                    <span>No tasks in this stage</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h3>Create Project Task</h3>
              <button className="btn-icon modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="modal-form">
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Build API Route"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select 
                  className="form-input"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Task Description</label>
                <textarea 
                  className="form-input" 
                  rows="3" 
                  placeholder="Provide scope guidelines..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <span>Add to Backlog</span>
                  <Check size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
