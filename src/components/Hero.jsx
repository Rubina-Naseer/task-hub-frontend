
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">YOUR WORKSPACE, SIMPLIFIED</span>

        <h1>
          Organize your work.
          <br />
          <span>Achieve more.</span>
        </h1>

        <p>
          A simple and elegant way to manage your daily tasks,
          stay focused, and get things done.
        </p>

        <a href="#tasks" className="hero-button">
          Start Managing Tasks →
        </a>

        <div className="hero-note">
          Simple. Organized. Productive.
        </div>
      </div>

      <div className="hero-visual">
        <div className="preview-card">
          <div className="preview-header">
            <div>
              <small>YOUR OVERVIEW</small>
              <h3>Today's Tasks</h3>
            </div>
            <span className="preview-icon">✦</span>
          </div>

          <div className="preview-task completed">
            <span>✓</span>
            Plan your day
          </div>

          <div className="preview-task">
            <span>○</span>
            Complete project
          </div>

          <div className="preview-task">
            <span>○</span>
            Review progress
          </div>

          <div className="preview-footer">
            <span>Stay on track</span>
            <strong>3 tasks</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
