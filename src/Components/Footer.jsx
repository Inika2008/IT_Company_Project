import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-about">
          <h2>
            <span>Tech</span>Sphere
          </h2>
          <p>
            Empowering businesses through cloud software, automation, and digital transformation.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#solutions">Solutions</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: info@techsphere.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Chennai, India</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#hero" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#hero" aria-label="Instagram"><FaInstagram /></a>
            <a href="#hero" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#hero" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <hr />

      <div className="copyright">
        © 2026 TechSphere Technologies. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;