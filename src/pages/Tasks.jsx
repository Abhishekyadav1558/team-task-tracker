
import { useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import { initialUsers } from '../data/users';


export const initialTasks = [
  {
    id: 1,
    title: 'Create Login Page',
    project: 'Website Development',
    assignee: 'Admin',
    status: 'Completed',
    priority: 'High',
    dueDate: '2026-12-10',
  },
  {
    id: 2,
    title: 'Design Dashboard',
    project: 'Admin Dashboard',
    assignee: 'John',
    status: 'In Progress',
    priority: 'Medium',
    dueDate: '2026-12-20',
  },
  {
    id: 3,
    title: 'API Integration',
    project: 'Mobile App',
    assignee: 'Alex',
    status: 'Pending',
    priority: 'Low',
    dueDate: '2026-12-25',
  },
  {
    id: 4,
    title: 'Create Homepage',
    project: 'Website Development',
    assignee: 'Sarah',
    status: 'Pending',
    priority: 'High',
    dueDate: '2026-12-22',
  },
  {
    id: 5,
    title: 'Build Navigation Bar',
    project: 'Website Development',
    assignee: 'Michael',
    status: 'In Progress',
    priority: 'Medium',
    dueDate: '2026-12-19',
  },
  {
    id: 6,
    title: 'Design App Screens',
    project: 'Mobile App',
    assignee: 'Sarah',
    status: 'Completed',
    priority: 'High',
    dueDate: '2026-12-12',
  },
  {
    id: 7,
    title: 'Create User Profile',
    project: 'Mobile App',
    assignee: 'John',
    status: 'Pending',
    priority: 'Low',
    dueDate: '2026-12-28',
  },
  {
    id: 8,
    title: 'Build Sidebar',
    project: 'Admin Dashboard',
    assignee: 'Alex',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2026-12-21',
  },
  {
    id: 9,
    title: 'Create Reports Page',
    project: 'Admin Dashboard',
    assignee: 'Michael',
    status: 'Pending',
    priority: 'Medium',
    dueDate: '2026-12-30',
  },
  {
    id: 10,
    title: 'Add Contact Form',
    project: 'Website Development',
    assignee: 'John',
    status: 'Completed',
    priority: 'Low',
    dueDate: '2026-12-14',
  },
  {
    id: 11,
    title: 'Test Login Functionality',
    project: 'Website Development',
    assignee: 'Sarah',
    status: 'Pending',
    priority: 'High',
    dueDate: '2026-12-23',
  },
  {
    id: 12,
    title: 'Implement App Settings',
    project: 'Mobile App',
    assignee: 'Michael',
    status: 'In Progress',
    priority: 'Medium',
    dueDate: '2026-12-26',
  },
  {
    id: 13,
    title: 'Create Analytics Cards',
    project: 'Admin Dashboard',
    assignee: 'Admin',
    status: 'Completed',
    priority: 'High',
    dueDate: '2026-12-15',
  },
  {
    id: 14,
    title: 'Responsive Design Testing',
    project: 'Website Development',
    assignee: 'Alex',
    status: 'Pending',
    priority: 'Medium',
    dueDate: '2026-12-29',
  },
  {
    id: 15,
    title: 'Fix UI Issues',
    project: 'Mobile App',
    assignee: 'John',
    status: 'In Progress',
    priority: 'Low',
    dueDate: '2026-12-24',
  },
];


const emptyForm = {
  title: '',
  project: '',
  assignee: '',
  status: 'Pending',
  priority: 'Medium',
  dueDate:'',
};

function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [tasksLoaded, setTasksLoaded] = useState(false);

  // Load Projects from LocalStorage
  const [projects, setProjects] = useState(() => {
    try {
      const savedProjects = localStorage.getItem('projects');
      const parsedProjects = savedProjects
        ? JSON.parse(savedProjects)
        : [];

      return Array.isArray(parsedProjects) ? parsedProjects : [];
    } catch {
      return [];
    }
  });

  // Load Tasks from Data Service
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      setError('');

      try {
        const savedTasks = await dataService.getData('tasks', initialTasks);
        const existingTasks = Array.isArray(savedTasks)
         ? savedTasks
         : [];
       
       const newTasks = initialTasks.filter(
         (seedTask) =>
           !existingTasks.some(
             (existingTask) => existingTask.id === seedTask.id
           )
       );

      setTasks([...existingTasks, ...newTasks]);
      } catch (error) {
        console.error('Unable to load tasks:', error);
        setError(error.message || 'Unable to load tasks.');
      } finally {
        setLoading(false);
        setTasksLoaded(true);
      }
    };

    loadTasks();
  }, [retryCount]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('None');

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Save tasks in LocalStorage
  
useEffect(() => {
  if (!tasksLoaded) return;
  const saveTasks = async () => {
    try {
      await dataService.saveData('tasks', tasks);
    } catch (error) {
      console.error('Unable to save tasks:', error);
    }
  };

  saveTasks();
}, [tasks, tasksLoaded]);


  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open Add Modal
  const openAddModal = () => {
    setEditId(null);
    setFormData({ ...emptyForm });
    setShowModal(true);
  };

  // Close Modal and Reset Form
  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setFormData({ ...emptyForm });
  };

  // Edit Task
  const handleEdit = (task) => {
    setEditId(task.id);

    setFormData({
      title: task.title || '',
      project: task.project || '',
      assignee: task.assignee || '',
      status: task.status || 'Pending',
      priority: task.priority || 'Medium',
      dueDate: task.dueDate || '',
    });

    setShowModal(true);
  };

  // Add or Update Task
  const handleSubmit = (e) => {
    e.preventDefault();

    const taskData = {
      ...formData,
      title: formData.title.trim(),
      project: formData.project.trim(),
      assignee: formData.assignee.trim(),
    };

    if (editId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editId
            ? { ...task, ...taskData }
            : task
        )
      );
    } else {
      setTasks((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...taskData,
        },
      ]);
    }

    closeModal();
  };

  // Delete Task
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    }
  };

  // Search and Filters
  
// Search, Filters and Sorting
const filteredTasks = tasks.filter((task) => {
  const searchText = search.toLowerCase();

  const matchesSearch =
    String(task.title || '').toLowerCase().includes(searchText) ||
    String(task.project || '').toLowerCase().includes(searchText) ||
    String(task.assignee || '').toLowerCase().includes(searchText);

  const matchesStatus =
    statusFilter === 'All' || task.status === statusFilter;

  const matchesPriority =
    priorityFilter === 'All' || task.priority === priorityFilter;

  const matchesAssignee =
    assigneeFilter === 'All' || task.assignee === assigneeFilter;

  return (
    matchesSearch &&
    matchesStatus &&
    matchesPriority &&
    matchesAssignee
  );
});

// Sort Tasks by Due Date
const sortedTasks = [...filteredTasks].sort((a, b) => {
  if (sortOrder === 'None') return 0;

  const dateA = a.dueDate || '9999-12-31';
  const dateB = b.dueDate || '9999-12-31';

  if (sortOrder === 'Ascending') {
    return dateA.localeCompare(dateB);
  }

  if (sortOrder === 'Descending') {
    return dateB.localeCompare(dateA);
  }

  return 0;
});


  if (loading) {
  return (
    <div className="container text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted mt-3">Loading tasks...</p>
    </div>
  );
}

if (error) {
  return (
    <div className="container py-5 text-center">
      <div className="alert alert-danger">{error}</div>
      <button
        className="btn btn-primary"
        onClick={() => setRetryCount((count) => count + 1)}
      >
        <i className="bi bi-arrow-clockwise me-2"></i>
        Retry
      </button>
    </div>
  );
}

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Tasks</h2>
          <p className="text-muted mb-0">
            Manage all your team tasks
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openAddModal}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Task
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-12 col-md-4">
              <input
                type="search"
                className="form-control"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search tasks"
              />
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                aria-label="Filter by priority"
              >
                <option value="All">All Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* Assignee and Sorting Filters */}
<div className="card border-0 shadow-sm mb-4">
  <div className="card-body">
    <div className="row g-3">

      {/* Assignee Filter */}
      <div className="col-12 col-md-6">
        <label className="form-label fw-semibold">
          Filter by Assignee
        </label>

        <select
          className="form-select"
          value={assigneeFilter}
          onChange={(e) => setAssigneeFilter(e.target.value)}
        >
          <option value="All">All Assignees</option>

          {[...new Set(
            tasks.map((task) => task.assignee).filter(Boolean)
          )].map((assignee) => (
            <option key={assignee} value={assignee}>
              {assignee}
            </option>
          ))}
        </select>
      </div>

      {/* Sorting */}
      <div className="col-12 col-md-6">
        <label className="form-label fw-semibold">
          Sort by Due Date
        </label>

        <select
          className="form-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="None">Default Order</option>
          <option value="Ascending">Earliest First</option>
          <option value="Descending">Latest First</option>
        </select>
      </div>

        </div>
      </div>
    </div> 
      {/* Task Count */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">All Tasks</h5>
        <span className="text-muted">
          {filteredTasks.length} Tasks
        </span>
      </div>

      {/* Tasks Table */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">

            <thead className="table-light">
              <tr>
                <th>Task</th>
                <th>Project</th>
                <th>Assignee</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedTasks.map((task) => (
                <tr key={task.id}>

                  <td className="fw-semibold">
                    {task.title}
                  </td>

                  <td>{task.project}</td>

                  <td>{task.assignee}</td>

                  <td>
                    <span className={`badge ${
                      task.status === 'Completed'
                        ? 'text-bg-success'
                        : task.status === 'Pending'
                        ? 'text-bg-warning'
                        : 'text-bg-info'
                    }`}>
                      {task.status}
                    </span>
                  </td>

                  <td>
                    <span className={`badge ${
                      task.priority === 'High'
                        ? 'text-bg-danger'
                        : task.priority === 'Medium'
                        ? 'text-bg-primary'
                        : 'text-bg-secondary'
                    }`}>
                      {task.priority}
                    </span>
                  </td>
                   
                  <td>{task.dueDate || 'Not set'}</td>

                  <td>
                    <div className="d-flex gap-2">

                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEdit(task)}
                        aria-label={`Edit ${task.title}`}
                        title="Edit Task"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(task.id)}
                        aria-label={`Delete ${task.title}`}
                        title="Delete Task"
                      >
                        <i className="bi bi-trash"></i>
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-5 text-muted"
                  >
                    <i className="bi bi-inbox fs-2 d-block mb-2"></i>
                    No tasks found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div
          className="project-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="task-modal-title"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="d-flex justify-content-between align-items-center mb-4">

              <h4
                className="fw-bold mb-0"
                id="task-modal-title"
              >
                {editId !== null ? 'Edit Task' : 'Add New Task'}
              </h4>

              <button
                type="button"
                className="btn-close"
                onClick={closeModal}
                aria-label="Close"
              ></button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Task Title</label>
                <input
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter task title"
                  maxLength={100}
                  required
                />
              </div>

              <div className="mb-3">
               <label className="form-label">Project Name</label>

                <select
                  name="project"
                  className="form-select"
                  value={formData.project}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Project</option>
              
                  {projects.map((project) => (
                    <option key={project.id} value={project.name}>
                      {project.name}
                    </option>
                  ))}
                </select>
              
                {projects.length === 0 && (
                  <small className="text-danger">
                    No projects available. Please create a project first.
                  </small>
                )}
            </div>

              <div className="mb-3">
              <label className="form-label">Assignee</label>
            
              <select
                name="assignee"
                className="form-select"
                value={formData.assignee}
                onChange={handleChange}
                required
              >
                <option value="">Select Assignee</option>
            
                {initialUsers.map((user) => (
                  <option key={user.id} value={user.name}>
                    {user.name}
                  </option>
                ))}
              </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label">Priority</label>
                <select
                  name="priority"
                  className="form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
                

              <div className="mb-3">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  name="dueDate"
                  className="form-control"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                />
               </div>

              <div className="d-flex justify-content-end gap-2">

                <button
                  type="button"
                  className="btn btn-light"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {editId !== null ? 'Update Task' : 'Save Task'}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Tasks;
