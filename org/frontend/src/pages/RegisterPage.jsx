import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';

const RegisterPage = () => {
  const { register } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 3) {
      nextErrors.name = 'Name must be at least 3 characters';
    }
    if (!form.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await register({ name: form.name, email: form.email, password: form.password });
    navigate('/');
  };

  return (
    <div className="section-shell p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
        Register
      </p>
      <h2 className="mt-4 font-display text-5xl text-moss">Create your account</h2>
      <p className="mt-3 subtle-copy">
        Form validation is handled on the frontend for a clean auth experience.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {[
          ['name', 'Full name', 'text'],
          ['email', 'Email', 'email'],
          ['password', 'Password', 'password'],
          ['confirmPassword', 'Confirm password', 'password'],
        ].map(([key, label, type]) => (
          <label key={key} className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
            <input
              type={type}
              value={form[key]}
              onChange={(event) =>
                setForm((current) => ({ ...current, [key]: event.target.value }))
              }
              className="input-field"
            />
            {errors[key] ? (
              <span className="mt-2 block text-sm text-[#c15443]">{errors[key]}</span>
            ) : null}
          </label>
        ))}

        <button type="submit" className="btn-primary w-full">
          Register
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/70">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-ember">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
