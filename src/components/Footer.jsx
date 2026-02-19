import React from "react";
import { Link } from "react-router-dom";   
import { FiPhone, FiMail, FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiLinkedin } from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";
import "./Footer.css";


const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "EPC Projects", href: "#ecp" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
  { name: "Contact Us", href: "#contact" }
];


const Footer = () => {
  return (
    <footer className="footer">
       <div className="footer-container">

          {/* LEFT SIDE */}
          <div className="footer-left">
                <nav className="footer-nav">
                    {NAV_LINKS.map(link => (
                      <Link key={link.name} to={link.href}>{link.name}</Link>
                    ))}
                </nav>

              <div className="footer-bottom">
                  © 2026 Padmatech Industries Pvt. Ltd. | All Rights Reserved
              </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="footer-right">

            <div className="footer-contact">
              <p><FiPhone className="footer-icon" /> +91 9146140044</p>
              <p><FiMail className="footer-icon" /> padmatechindustries@gmail.com</p>
            </div>

            <div className="footer-social">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FiInstagram /></a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FiFacebook /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FiTwitter /></a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><FiYoutube /></a>
              <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer"><FaPinterestP /></a>
            </div>


          </div>

       </div>
    </footer>
  );
};

export default Footer;
