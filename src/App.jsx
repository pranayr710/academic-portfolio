import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EngineeringProjects from './pages/EngineeringProjects';
import Contact from './pages/Contact';
import Icon from './components/Icon';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div className="page-enter" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<EngineeringProjects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router basename="/academic-portfolio">
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <ScrollToTop />

        <main id="main" style={{ flex: 1 }}>
          <AnimatedRoutes />
        </main>

        <footer className="site-footer">
          <div className="footer-links">
            <a href="https://github.com/pranayr710" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a href="mailto:pranayraparla3@gmail.com" aria-label="Email">
              <Icon name="mail" />
            </a>
          </div>
          <p>© 2026 Megha Pranay Raparla · designed &amp; built by me</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
