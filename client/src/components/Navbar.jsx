import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      if (scrollPosition > 50) {
        setIsScrolled(true);
        document.body.classList.add('navbar-scrolled');
      } else {
        setIsScrolled(false);
        document.body.classList.remove('navbar-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.classList.remove('navbar-scrolled');
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`Navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className='navContainer'>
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
            <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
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
      </div>
    </nav>
  )
}
