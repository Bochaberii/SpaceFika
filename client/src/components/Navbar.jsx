import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className='Navbar'>
      <div className='navTopBar'>
        <Link to="/" className='logoLink'>
          <img src="/images/space-fika-logo.png" alt="Space Fika logo" className='logoImage' />
        </Link>

        <button
          type='button'
          className='menuToggle'
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? '×' : '☰'}
        </button>
      </div>

      <ul className={`navList ${isMenuOpen ? 'open' : ''}`}>
        <li className='logo desktopLogo'>
          <Link to="/" className='logoLink'>
            <img src="/images/space-fika-logo.png" alt="Space Fika logo" className='logoImage' />
          </Link>
        </li>
        <li className='navItem'>
          <Link to="#products" onClick={closeMenu}>Products</Link>
        </li>
        <li className='navItem'>
          <Link to="#partnerships" onClick={closeMenu}>Partnerships</Link>
        </li>
        <li className='navItem'>
          <Link to="#trainings" onClick={closeMenu}>Trainings</Link>
        </li>
        <li className='navItem'>
          <Link to="#blog" onClick={closeMenu}>Blog</Link>
        </li>
        <li className='navItem'>
          <Link to="#contacts" onClick={closeMenu}>Contacts</Link>
        </li>     
      </ul>
    </nav>
  )
}
