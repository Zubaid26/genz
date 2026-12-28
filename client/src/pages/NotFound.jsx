import { Link } from 'react-router-dom';
import { FiCompass, FiArrowRight } from 'react-icons/fi';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page container">
      <div className="notfound-box">
        <div className="notfound-icon">
          <FiCompass />
        </div>
        <span className="notfound-code">404</span>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <div className="notfound-actions">
          <Link to="/products" className="btn-primary">
            <span>Shop the collection</span>
            <FiArrowRight />
          </Link>
          <Link to="/" className="btn-secondary">
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
