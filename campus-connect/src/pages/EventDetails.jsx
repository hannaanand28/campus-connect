import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEvent, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <main className='container'><p className='muted'>Loading event...</p></main>;
  if (error) return <main className='container'><p role='alert' className='error'>{error}</p></main>;

  const fillPercent = Math.min(100, Math.round((event.registered / event.seats) * 100));
  const badgeClass = `badge badge-${(event.category || '').toLowerCase()}`;

  return (
    <main className='container'>
      <Link to='/' className='back-link'>← Back to events</Link>
      <article className='card details'>
        <span className={badgeClass}>{event.category}</span>
        <h1>{event.title}</h1>
        <p className='muted'>Organised by {event.club}</p>
        <div className='details-row'>
          <span><strong>Date:</strong> {event.date}</span>
          <span><strong>Seats:</strong> {event.registered} of {event.seats} taken</span>
        </div>
        <div className='seat-bar'>
          <div className='seat-bar-fill' style={{ width: `${fillPercent}%` }} />
        </div>
        {user && user.role === 'admin' && (
          <button className='btn-danger' onClick={handleDelete}>Delete event</button>
        )}
      </article>
    </main>
  );
}
