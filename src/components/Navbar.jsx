import { useEffect, useState } from "react";

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

    return (
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
    <div className="logo">Sushma Srinivasan</div>
    <button
  className="menu-btn"
  onClick={() => setMenuOpen(!menuOpen)}
></button>
    <ul className={menuOpen ? "open" : ""}>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    
  </div>
</nav>
    );
  }
  
  export default Navbar;