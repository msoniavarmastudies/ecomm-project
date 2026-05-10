import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/authSlice';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsAuthenticating(true);

    // Simulate authentication delay
    setTimeout(() => {
      if (username === 'sonu' && password === 'pass') {
        dispatch(login({ username, role: 'admin' }));
        setIsAuthenticating(false);
        navigate('/', { replace: true });
      } else {
        setError('Invalid username or password');
        setIsAuthenticating(false);
      }
    }, 2000);
  };

  return (
    <section className="section__container">
      <h2 className="section__header">Login</h2>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6 p-6 border rounded-lg bg-white">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-2">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isAuthenticating}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isAuthenticating}
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="btn w-full disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isAuthenticating}
        >
          {isAuthenticating ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block animate-spin">⏳</span>
              Authenticating...
            </span>
          ) : (
            'Login'
          )}
        </button>

        {/* <p className="text-sm text-gray-600 text-center">
          Demo credentials: username: <strong>admin</strong>, password: <strong>password</strong>
        </p> */}
      </form>
    </section>
  );
};

export default Login;