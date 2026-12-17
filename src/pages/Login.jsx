
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
  if (
    email === 'admin@demo.com' &&
    password === 'password123'
  ) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem(
      'currentUser',
      JSON.stringify({
        name: 'Admin',
        email: email,
      })
    );
  
    navigate('/dashboard');
} else {
      setError('Invalid email or password!');
    }
  };

  return (
    <div className="login-container">
      <div className="card login-card shadow-lg border-0">
        <div className="card-body p-4 p-md-5">

          <h2 className="text-center fw-bold mb-2">
            Welcome Back
          </h2>

          <p className="text-center text-muted mb-4">
            Login to your account
          </p>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">
                Email Address
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>

              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
            >
              Login
            </button>
          </form>

          <p className="text-center text-muted mt-4 mb-0">
            Team Task Tracker
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
