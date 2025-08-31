import './Navbar.css';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="navbar__list">
        <li className="navbar__list-item selected">Home</li>
        <li className="navbar__list-item">Favorites</li>
      </ul>
    </nav>
  );
};
