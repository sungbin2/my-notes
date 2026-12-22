import { Link } from 'react-router-dom';

function Card({ to, title, label }) {
  return (
    <Link to={to} className="card">
      <span className="card-label">{label}</span>
      <strong>{title}</strong>
    </Link>
  );
}

export default Card;