import { useNavigate, Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import './index.css';

const Header = () => {
  const navigate = useNavigate();

  const onClickLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login', { replace: true });
  };

  return (
    <nav className="nav-lg-container">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 className="nav-heading">Tournify</h1>
      </Link>
      
      <div className="nav-list-container">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <p className="nav-list-element">Home</p>
        </Link>
        <p className="nav-list-element">Register</p>
        <button 
          type="button" 
          className="logout-button"
          style={{ backgroundColor: 'LightBlue', color: 'white', border: 'none', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }} 
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Header;