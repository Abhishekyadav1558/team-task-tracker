
import { useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import { initialTasks } from './Tasks';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Load tasks from LocalStorage
  
 
useEffect(() => {
  const loadTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const savedTasks = await dataService.getData('tasks', initialTasks);
      setTasks(Array.isArray(savedTasks) ? savedTasks : []);
    } catch (error) {
      console.error('Error loading tasks:', error);
      setError(error.message || 'Unable to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  loadTasks();

  window.addEventListener('focus', loadTasks);

  return () => {
    window.removeEventListener('focus', loadTasks);
  };
}, [retryCount]);



  // Task Statistics
  const stats = [
    {
      title: 'Total Tasks',
      count: tasks.length,
      icon: 'bi-list-task',
      color: 'primary',
    },
    {
      title: 'In Progress',
      count: tasks.filter(
        (task) => task.status === 'In Progress'
      ).length,
      icon: 'bi-arrow-repeat',
      color: 'info',
    },
    {
      title: 'Completed',
      count: tasks.filter(
        (task) => task.status === 'Completed'
      ).length,
      icon: 'bi-check-circle',
      color: 'success',
    },
    {
      title: 'Pending',
      count: tasks.filter(
        (task) => task.status === 'Pending'
      ).length,
      icon: 'bi-clock',
      color: 'warning',
    },
  ];

  // Today's Date
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  // Next 7 Days
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  const nextWeekString = [
    nextWeek.getFullYear(),
    String(nextWeek.getMonth() + 1).padStart(2, '0'),
    String(nextWeek.getDate()).padStart(2, '0'),
  ].join('-');

  // Overdue Tasks
  const overdueTasks = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < todayString &&
      task.status !== 'Completed'
  );

  // Upcoming Tasks
  const upcomingTasks = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate >= todayString &&
      task.dueDate <= nextWeekString &&
      task.status !== 'Completed'
  );

 
  // Completed Tasks
const completedCount = tasks.filter(
  (task) => task.status === 'Completed'
).length;

// In Progress Tasks
const inProgressCount = tasks.filter(
  (task) => task.status === 'In Progress'
).length;

// Pending Tasks
const pendingCount = tasks.filter(
  (task) => task.status === 'Pending'
).length;

// Completion Percentage
const progress = tasks.length > 0
  ? Math.round((completedCount / tasks.length) * 100)
  : 0;

// Recent Tasks
const recentTasks = [...tasks].reverse().slice(0, 5);


if (loading) {
  return (
    <div className="container text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted mt-3">Loading dashboard...</p>
    </div>
  );
}

if (error) {
  return (
    <div className="container py-5 text-center">
      <div className="alert alert-danger">
        {error}
      </div>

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
    <div className="container-fluid py-3">

      {/* Page Heading */}
      <div className="mb-4">
        <h2 className="fw-bold">Dashboard</h2>
        <p className="text-muted">
          Welcome back! Here is your task overview.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {stats.map((item, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-2">
                    {item.title}
                  </p>
                  <h3 className="fw-bold mb-0">
                    {item.count}
                  </h3>
                </div>

                <div
                  className={`bg-${item.color}-subtle text-${item.color} rounded-3 p-3`}
                >
                  <i className={`bi ${item.icon} fs-4`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Task Progress Chart */}
<div className="card border-0 shadow-sm mb-4">
  <div className="card-body">
    <h5 className="fw-bold mb-4">
      Task Completion Progress
    </h5>

    <div className="d-flex justify-content-between mb-2">
      <span>Overall Progress</span>
      <strong>{progress}%</strong>
    </div>

    <div
      className="progress mb-4"
      style={{ height: '12px' }}
    >
      <div
        className="progress-bar bg-success"
        role="progressbar"
        style={{ width: `${progress}%` }}
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
      ></div>
    </div>

    <div className="row g-3">
      <div className="col-12 col-md-4">
        <div className="p-3 bg-success bg-opacity-10 rounded">
          <h4 className="text-success fw-bold">
            {completedCount}
          </h4>
          <span>Completed</span>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="p-3 bg-info bg-opacity-10 rounded">
          <h4 className="text-info fw-bold">
            {inProgressCount}
          </h4>
          <span>In Progress</span>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="p-3 bg-warning bg-opacity-10 rounded">
          <h4 className="text-warning fw-bold">
            {pendingCount}
          </h4>
          <span>Pending</span>
          </div>
         </div>
       </div>
     </div>
    </div>
      {/* Overdue and Upcoming Tasks */}
      <div className="row g-3 mb-4">

        {/* Overdue Tasks */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-exclamation-circle text-danger me-2"></i>
                  Overdue Tasks
                </h5>
                <span className="badge bg-danger">
                  {overdueTasks.length}
                </span>
              </div>

              {overdueTasks.length === 0 ? (
                <p className="text-muted mb-0">
                  No overdue tasks.
                </p>
              ) : (
                <div className="list-group list-group-flush">
                  {overdueTasks.map((task) => (
                    <div
                      className="list-group-item px-0"
                      key={task.id || task.title}
                    >
                      <div className="d-flex justify-content-between gap-2">
                        <strong>{task.title}</strong>
                        <span className="badge bg-danger">
                          {task.dueDate}
                        </span>
                      </div>
                      <small className="text-muted">
                        {task.project || 'No project assigned'}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-calendar-event text-primary me-2"></i>
                  Upcoming Deadlines
                </h5>
                <span className="badge bg-primary">
                  {upcomingTasks.length}
                </span>
              </div>

              {upcomingTasks.length === 0 ? (
                <p className="text-muted mb-0">
                  No upcoming deadlines in the next 7 days.
                </p>
              ) : (
                <div className="list-group list-group-flush">
                  {upcomingTasks.map((task) => (
                    <div
                      className="list-group-item px-0"
                      key={task.id || task.title}
                    >
                      <div className="d-flex justify-content-between gap-2">
                        <strong>{task.title}</strong>
                        <span className="badge bg-primary">
                          {task.dueDate}
                        </span>
                      </div>
                      <small className="text-muted">
                        {task.project || 'No project assigned'}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Recent Tasks */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">
            Recent Tasks
          </h5>

          {recentTasks.length === 0 ? (
            <p className="text-muted mb-0">
              No tasks available. Add your first task!
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Task</th>
                    <th>Project</th>
                    <th>Assignee</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                  </tr>
                </thead>

                <tbody>
                  {recentTasks.map((task, index) => (
                    <tr key={task.id || index}>
                      <td className="fw-semibold">
                        {task.title}
                      </td>
                      <td>
                        {task.project || '—'}
                      </td>
                      <td>
                        {task.assignee || '—'}
                      </td>
                      <td>
                        <span className="badge bg-secondary">
                          {task.status}
                        </span>
                      </td>
                      <td>
                        {task.priority || '—'}
                      </td>
                      <td>
                        {task.dueDate || 'Not set'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
