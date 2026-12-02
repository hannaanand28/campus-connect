import { Link } from 'react-router-dom';

export default function EventCard({ event, isRegistered, onToggle }) {
  const taken = event.registered + (isRegistered ? 1 : 0);
  const seatsLeft = Math.max(0, event.seats - taken);
  const fillPercent = Math.min(100, Math.round((taken / event.seats) * 100));
  const badgeClass = `badge badge-${(event.category || '').toLowerCase()}`;

  return (
    <article className='card'>
      <span className={badgeClass}>{event.category}</span>
      <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
      <p className='muted'>{event.club} · {event.date}</p>
      <p className={`seat-meta${seatsLeft === 0 ? ' sold-out' : ''}`}>
        {seatsLeft > 0 ? `${seatsLeft} of ${event.seats} seats left` : 'Sold out'}
      </p>
      <div className='seat-bar'>
        <div className='seat-bar-fill' style={{ width: `${fillPercent}%` }} />
      </div>
      <button
        className={isRegistered ? 'btn-secondary' : ''}
        onClick={() => onToggle(event.id)}
        disabled={seatsLeft === 0 && !isRegistered}
      >
        {isRegistered ? 'Cancel RSVP' : 'RSVP'}
      </button>
    </article>
  );
}
