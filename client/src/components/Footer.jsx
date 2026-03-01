import { Link } from 'react-router-dom';

export default function Footer() {
    return (
      <footer className='footer'>
        <div className='footerColumns'>
          <div className='footerSection'>
            <div className='cansatParagraph'>
              <img src='/images/space-fika-logo.png' alt='Space Fika logo' className='footerBrandLogo' />
              <h2>Space Fika</h2>
              <p>Empowering the next generation of space scientists</p>
            </div>
        
            <div>
              <h2>Quick Links</h2>
              <ul className='footerLinks'>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/events">Events</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </div>
          </div>
        
          <div className='footerSection'>
            <div>
              <h2>Contact Us</h2>
              <p>+254725921169</p>
              <p>cansatkenya@gmail.com</p>
              <p>University Way, Nairobi Kenya</p>
            </div>
        
            <div>
              <h2>Legal</h2>
              <p>Privacy Policy</p>
              <p>Accessibility Statement</p>
            </div>
          </div>
        </div>

        <p className='copyrightStatement'>
          © 2026 Cansat Kenya. All rights reserved.
        </p>
      </footer>  
    )
}