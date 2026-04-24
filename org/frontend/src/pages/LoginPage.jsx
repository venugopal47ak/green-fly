import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';

const LoginPage = () => {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const loggedInUser = await login(form);
    if (!loggedInUser) return;

    if (loggedInUser.role === 'superadmin') {
      navigate('/admin/super-admin');
      return;
    }

    if (loggedInUser.role === 'admin') {
      navigate('/admin');
      return;
    }

    navigate('/');
  };

  return (
    <div className="section-shell p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
        Login
      </p>
      <h2 className="mt-4 font-display text-5xl text-moss">Sign in to continue</h2>
      <p className="mt-3 subtle-copy">
        Demo JWT handling is stored in localStorage after login.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            className="input-field"
            placeholder="user@gopalpickels.com"
          />
          {errors.email ? (
            <span className="mt-2 block text-sm text-[#c15443]">{errors.email}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm((current) => ({ ...current, password: event.target.value }))
            }
            className="input-field"
            placeholder="Enter password"
          />
          {errors.password ? (
            <span className="mt-2 block text-sm text-[#c15443]">
              {errors.password}
            </span>
          ) : null}
        </label>

        <button type="submit" className="btn-primary w-full">
          Login
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/70">
        New here?{' '}
        <Link to="/register" className="font-semibold text-ember">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
