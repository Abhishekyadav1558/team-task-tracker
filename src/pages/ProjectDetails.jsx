
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { initialUsers } from '../data/users';

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load Project Details
  
useEffect(() => {
  const loadProjectDetails = async () => {
    setLoading(true);

    try {
      const savedProjects = await dataService.getData('projects', []);

      const selectedProject = savedProjects.find(
        (item) => String(item.id) === id
      );

      setProject(selectedProject || null);

      if (selectedProject) {
        try {
          const savedTasks = await dataService.getData('tasks', []);

          const projectTasks = savedTasks.filter(
            (task) => task.project === selectedProject.name
          );

          setTasks(projectTasks);
        } catch (error) {
          console.error('Unable to load project:', error);
          setError(error.message || 'Unable to load project.');
          setProject(null);
          setTasks([]);
        }
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error('Unable to load project:', error);
      setProject(null);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  loadProjectDetails();
}, [id]);


  // Loading Screen
  if (loading) {
    return (
      <div className="container text-center py-5">
        <div
          className="spinner-border text-primary"
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading project...</p>
      </div>
    );
  }
  
  // Loading Error
     if (error) {
       return (
         <div className="container p-4">
           <div className="alert alert-danger">
             {error}
           </div>
     
           <button
             className="btn btn-primary"
             onClick={() => window.location.reload()}
           >
             Try Again
           </button>
         </div>
       );
     }
  // Project Not Found
  if (!project) {
    return (
      <div className="container p-4">
        <h3>Project Not Found</h3>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/projects')}
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;

  return (
    <div className="container-fluid p-4">

      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate('/projects')}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back to Projects
      </button>

      {/* Project Information */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h2 className="fw-bold">{project.name}</h2>

          <p className="text-muted">
            {project.description}
          </p>

          <div className="d-flex justify-content-between mb-2">
            <strong>Project Progress</strong>
            <strong>{project.progress}%</strong>
          </div>

          <div className="progress" style={{ height: '10px' }}>
            <div
              className="progress-bar"
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Project Members */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">
            <i className="bi bi-people me-2"></i>
            Project Members
          </h5>

          <div className="d-flex flex-wrap gap-2">
            {initialUsers
             .filter((user) => project.memberIds?.includes(user.id))
             .map((user) => (
               <span
                 key={user.id}
                 className="badge bg-primary p-2"
               >
                 {user.name}
               </span>
             ))}
          </div>
        </div>
      </div>

      {/* Task Statistics */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <h6>Total Tasks</h6>
            <h3>{tasks.length}</h3>
          </div>
        </div>

        <div className="col-12 col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <h6>Completed</h6>
            <h3 className="text-success">{completedTasks}</h3>
          </div>
        </div>

        <div className="col-12 col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <h6>In Progress</h6>
            <h3 className="text-info">{inProgressTasks}</h3>
          </div>
        </div>

        <div className="col-12 col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <h6>Pending</h6>
            <h3 className="text-warning">{pendingTasks}</h3>
          </div>
        </div>
      </div>

      {/* Project Tasks */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Project Tasks</h5>

          {tasks.length === 0 ? (
            <p className="text-muted mb-0">
              No tasks available for this project.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Task</th>
                    <th>Assignee</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.title}</td>
                      <td>{task.assignee}</td>
                      <td>{task.status}</td>
                      <td>{task.priority}</td>
                      <td>{task.dueDate || 'Not set'}</td>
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

export default ProjectDetails;
