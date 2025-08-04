import {
    FaHeart, FaRobot, FaLandmark, FaHatWizard, FaUserSecret,
    FaUser, FaPaintBrush, FaPlane, FaBookOpen,
    FaTwitter, FaFacebook, FaInstagram, FaLinkedin
  } 
  from 'react-icons/fa';
  import './Footer.css';
  
  const categories = [
    { name: 'Romance', key: 'romance', icon: <FaHeart /> },
    { name: 'Science Fiction', key: 'science_fiction', icon: <FaRobot /> },
    { name: 'History', key: 'history', icon: <FaLandmark /> },
    { name: 'Fantasy', key: 'fantasy', icon: <FaHatWizard /> },
    { name: 'Mystery', key: 'mystery', icon: <FaUserSecret /> },
    { name: 'Biography', key: 'biography', icon: <FaUser /> },
    { name: 'Art', key: 'art', icon: <FaPaintBrush /> },
    { name: 'Travel', key: 'travel', icon: <FaPlane /> },
    { name: 'Philosophy', key: 'philosophy', icon: <FaBookOpen /> },
  ];
  
  function Footer() {
    return (
      <footer id="Contact" className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BARTLEBY</h3>
            <p>Discover thousands of books across genres</p>
          </div>
  
          <div className="footer-section">
            <h3>Categories</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.key}>
                  <a href={`/category/${cat.key}`}>
                    <span style={{ marginRight: '8px' }}>{cat.icon}</span>
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
  
          <div className="footer-section">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://x.com/ahmeddrabeii" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href="https://www.facebook.com/share/1JJbgnqhxW/" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
              <a href="https://www.instagram.com/ahmeddrabeii" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/ahmed-rabei-8604b0357" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
  
        <div className="copyright">
       <b><p>&copy; 2025 BARTLEBY. All Rights Reserved.</p></b>   
        </div>
      </footer>
    );
  }
  
  export default Footer;
  