
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Task<span>Hub.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
      </div>

      <a href="#tasks" className="nav-button">
        Get Started
      </a>
    </nav>
  );
}

export default Navbar;
