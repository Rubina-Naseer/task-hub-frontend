
function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <span>WHY TASKHUB?</span>
        <h2>Everything you need to stay organized.</h2>
        <p>Manage your daily work without unnecessary complexity.</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">✦</div>
          <h3>Create Tasks</h3>
          <p>Add new tasks and keep all your work in one place.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">✓</div>
          <h3>Track Progress</h3>
          <p>Mark tasks as completed and see what you've achieved.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">↻</div>
          <h3>Stay Flexible</h3>
          <p>Edit or delete tasks whenever your plans change.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
