import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api';
import { useAuth } from '../AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await registerUser({ name, email, password });
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className='container'>
      <h1>Register</h1>
      <form className='form' onSubmit={handleSubmit}>
        <label>Name
          <input type='text' value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>Email
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>Password (min 6 characters)
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p role='alert' className='error'>{error}</p>}
        <button type='submit' disabled={loading}>{loading ? 'Creating account...' : 'Register'}</button>
      </form>
    </main>
  );
}
