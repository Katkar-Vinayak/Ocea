import "../styles/LandingPage.css"

function LandingPage() {
  return (
    <div id="container">
      {/* Background Video */}
      <div id="background">
        <video
          playsInline
          autoPlay
          muted
          loop
          poster="/src/assets/images/placeholder.png"
          id="bg-portrait"
          className="mobile"
        >
          <source src="/src/assets/videos/ocean_mobile.mp4" type="video/mp4" />
        </video>
        <video autoPlay muted loop id="background-video">
          <source
            src="https://cdn.pixabay.com/video/2024/02/12/200245-912370050_large.mp4"
            type="video/mp4"
          />
        </video>

        <div id="top-gradient"></div>
        <div id="bottom-gradient"></div>
      </div>

      {/* Navigation */}
      <nav id="main-nav">
        <a href="#articles" className="nav-link">
          Articles
        </a>
        <a href="/login" className="nav-link">
          Login
        </a>
      </nav>

      {/* Hero Section */}
      <section id="featured" className="page">
        <a id="logo" href=".">
          <img src="/src/assets/images/logo.png" alt="Ocean Hazard Portal" />
        </a>
        <div id="featured-content" className="bottom-aligned-content">
          <h1 className="title">Together for Safer Oceans</h1>
          <h2>Report hazards. Save lives. Protect communities.</h2>
          <div id="featured-buttons" className="button-wrap">
            <div className="cta-buttons">
              <a href="/signup" className="btn">
                Create an account
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="page">
        <div className="content">
          <h2>Latest Updates</h2>
          <div className="cards">
            <div className="card">
              <h3>🌐 Tsunami Alert</h3>
              <p>
                Authorities monitoring unusual seismic activity in the Indian
                Ocean.
              </p>
            </div>
            <div className="card">
              <h3>🚨 SOS Response</h3>
              <p>
                Volunteers dispatched to coastal areas affected by heavy floods.
              </p>
            </div>
            <div className="card">
              <h3>📢 Safety Tips</h3>
              <p>Know what to do before, during, and after ocean hazards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer">
        &copy; {new Date().getFullYear()} Ocean Hazard Portal
      </footer>
    </div>
  )
}

export default LandingPage
