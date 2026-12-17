
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { initialUsers } from '../data/users';


const initialProjects = [
  {
    id: 1,
    name: 'Website Development',
    description: 'Create a responsive company website.',
    progress: 75,
    memberIds: [1, 2, 3],
  },
  {
    id: 2,
    name: 'Mobile App',
    description: 'Develop a mobile application.',
    progress: 45,
    memberIds: [1, 3],
  },
  {
    id: 3,
    name: 'Admin Dashboard',
    description: 'Build an admin dashboard UI.',
    progress: 100,
    memberIds: [1, 2],
  },
];


function Projects() {
   
const [projects, setProjects] = useState(initialProjects);
const [projectsLoaded, setProjectsLoaded] = useState(false);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
const [retryCount, setRetryCount] = useState(0);


useEffect(() => {
  const loadProjects = async () => {
    setLoading(true);
    setError('');

    try {
      const savedProjects = await dataService.getData(
        'projects',
        initialProjects
      );

      const parsed = Array.isArray(savedProjects)
        ? savedProjects
        : initialProjects;

      const updatedProjects = parsed.map((project) => {
  const defaultProject = initialProjects.find(
    (item) => item.id === project.id
  );

  return {
    ...project,
    memberIds: defaultProject
      ? defaultProject.memberIds
      : Array.isArray(project.memberIds)
        ? project.memberIds
        : [1],
  };
});

      setProjects(updatedProjects);
    } catch (error) {
      console.error('Unable to load projects:', error);
      setError(error.message || 'Unable to load projects.');
    } finally {
      setLoading(false);
      setProjectsLoaded(true);
    }
  };

  loadProjects();
}, [retryCount]);


useEffect(() => {
  if (!projectsLoaded) return;

  dataService.saveData('projects', projects)
    .catch((error) => {
      console.error('Unable to save projects:', error);
    });
}, [projects, projectsLoaded]);


  const [tasks, setTasks] = useState(() => {
  try {
    const savedTasks = localStorage.getItem('tasks');
    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch {
    return [];
  }
});

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');

  const [formData, setFormData] = useState({
  name: '',
  description: '',
  progress: 0,
  memberIds: [1],
  });

  



  // Search Projects
const filteredProjects = projects.filter((project) =>
  project.name.toLowerCase().includes(search.toLowerCase())
); 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add Modal
  const openAddModal = () => {
    setEditId(null);
    setFormData({
      name: '',
      description: '',
      progress: 0,
      memberIds: [1],
    });
    setShowModal(true);
  };

  // Open Edit Modal
  const handleEdit = (project) => {
    setEditId(project.id);

    setFormData({
  name: project.name,
  description: project.description,
  progress: project.progress,
  memberIds: project.memberIds || [1],
});

    setShowModal(true);
  };

  // Save or Update Project
  const handleSubmit = (e) => {
    e.preventDefault();

    const projectData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      progress: Number(formData.progress),
      memberIds: formData.memberIds,
    };

    if (editId !== null) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editId
            ? { ...project, ...projectData }
            : project
        )
      );
    } else {
      setProjects((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...projectData,
          members: ['Admin'],
        },
      ]);
    }

    setShowModal(false);
    setEditId(null);
  };

  // Delete Project
  const handleDelete = (id) => {
    if (window.confirm('Delete this project?')) {
      setProjects((prev) =>
        prev.filter((project) => project.id !== id)
      );
    }
  };


if (loading) {
  return (
    <div className="container text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted mt-3">Loading projects...</p>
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
    <div className="container-fluid p-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Projects</h2>
          <p className="text-muted mb-0">
            Manage all your team projects
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openAddModal}
        >
          + Add Project
        </button>
      </div>
      
            {/* Search Projects */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <input
            type="search"
            className="form-control"
            placeholder="Search projects by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
        </div>
      </div>

      {/* Project Cards */}
        <div className="row g-4">
        
         {filteredProjects.map((project) => {
        const projectTasks = tasks.filter(
          (task) => task.project === project.name
        );
      
        return (
            <div
              className="col-12 col-md-6 col-xl-4"
              key={project.id}
            >
              <div className="card project-card shadow-sm border-0 h-100">
                <div className="card-body">
        
                  <div className="d-flex justify-content-between align-items-start">
                    <h5 className="fw-bold">
                  <Link
                    to={`/projects/${project.id}`}
                     className="text-decoration-none text-dark"
                    >
                    {project.name}
                  </Link>
                 </h5>
        
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEdit(project)}
                        aria-label={`Edit ${project.name}`}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
        
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(project.id)}
                        aria-label={`Delete ${project.name}`}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
        
                  <p className="text-muted">
                    {project.description}
                  </p>

                
                  <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">
                    <i className="bi bi-list-task me-2"></i>
                    Total Tasks
                  </span>
                
                  <strong>{projectTasks.length}</strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">
                    <i className="bi bi-people me-2"></i>
                    Members
                  </span>
                 <strong>
                   {initialUsers.filter((user) =>
                     project.memberIds?.includes(user.id)
                   ).length}
                 </strong>
                </div>
        
                  <div className="d-flex justify-content-between mb-2">
                    <small>Progress</small>
                    <strong>{project.progress}%</strong>
                  </div>
        
                  <div className="progress mb-3">
                    <div
                      className="progress-bar"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
        
                  <span className={`badge ${
                    project.progress === 100
                      ? 'text-bg-success'
                      : 'text-bg-info'
                  }`}>
                    {project.progress === 100
                      ? 'Completed'
                      : 'In Progress'}
                  </span>
                  </div>
               </div>
             </div>
           );
         })}
        
          {filteredProjects.length === 0 && (
            <div className="col-12">
              <div className="text-center py-5 text-muted">
                <i className="bi bi-search fs-2 d-block mb-2"></i>
                <h5>No Projects Found</h5>
                <p>Try searching with another project name.</p>
              </div>
            </div>
          )}
        
        </div>
               
        
              {/* Add / Edit Modal */}
              {showModal && (
                <div className="project-modal-overlay">
          <div className="project-modal">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                {editId !== null ? 'Edit Project' : 'Add New Project'}
              </h4>

              <button
                className="btn-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              />
            </div>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Project Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter project name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={80}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  placeholder="Enter project description"
                  value={formData.description}
                  onChange={handleChange}
                  maxLength={300}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Progress: {formData.progress}%
                </label>

                <input
                  type="range"
                  name="progress"
                  className="form-range"
                  min="0"
                  max="100"
                  value={formData.progress}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                 <label className="form-label fw-semibold">
                   Project Members
                 </label>
               
                 {initialUsers.map((user) => (
                   <div className="form-check" key={user.id}>
                     <input
                       type="checkbox"
                       className="form-check-input"
                       id={`member-${user.id}`}
                       checked={formData.memberIds.includes(user.id)}
                       onChange={(e) => {
                         const updatedMembers = e.target.checked
                           ? [...formData.memberIds, user.id]
                           : formData.memberIds.filter(
                               (id) => id !== user.id
                             );
               
                         setFormData((prev) => ({
                           ...prev,
                           memberIds: updatedMembers,
                         }));
                       }}
                     />
               
                     <label
                       className="form-check-label"
                       htmlFor={`member-${user.id}`}
                     >
                       {user.name}
                     </label>
                   </div>
                 ))}
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {editId !== null ? 'Update Project' : 'Save Project'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Projects;
