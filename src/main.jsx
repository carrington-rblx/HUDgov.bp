import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ChevronDown, ChevronRight, ArrowUp, ChevronDown as Down, Pause, Play } from 'lucide-react';
import './styles.css';

function App() {
  const [query, setQuery] = useState('');
  const [paused, setPaused] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  function submitSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = 'https://www.va.gov/search/?q=' + encodeURIComponent(query.trim());
  }

  return (
    <main className="page-shell">
      <section className="hero" aria-label="Welcome to VA">
        <div className={`hero-photo ${paused ? 'is-paused' : ''}`} />
        <div className="hero-shade" />
        <header className="site-header">
          <a className="brand" href="https://www.va.gov/" aria-label="U.S. Department of Veterans Affairs home">
            <span className="va-wordmark">VA</span>
            <span className="brand-divider" />
            <img className="va-seal" src="https://www.va.gov/img/design/logo/va-seal-white.svg" alt="" />
            <span className="brand-name">U.S. Department<br />of Veterans Affairs</span>
          </a>
          <nav className="primary-nav" aria-label="Main navigation">
            <a href="https://www.va.gov/">VA Benefits and Healthcare <ChevronDown size={18} strokeWidth={2.5} /></a>
            <a href="https://www.va.gov/about_va/">About VA <ChevronDown size={18} strokeWidth={2.5} /></a>
            <a href="https://www.va.gov/find-locations/">Find a VA Location</a>
            <a href="https://www.va.gov/contact-us/">Contact us</a>
          </nav>
          <div className="header-actions">
            <a className="header-search" href="https://www.va.gov/search/"><Search size={23} strokeWidth={2.4} /> <span>Search</span></a>
            <a className="sign-in-top" href="https://www.va.gov/sign-in/">Sign in</a>
          </div>
        </header>

        <button className="motion-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play motion' : 'Pause motion'}>
          {paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />} {paused ? 'Play motion' : 'Pause motion'}
        </button>

        <div className="hero-content">
          <h1>Welcome to VA</h1>
          <form className="hero-search" onSubmit={submitSearch}>
            <Search className="search-leading" size={21} strokeWidth={2.4} />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search VA.gov" aria-label="Search VA.gov" />
            <button type="submit" aria-label="Submit search"><ArrowUp size={22} strokeWidth={2.2} /></button>
          </form>
          <div className="hero-links">
            <a className="sign-in-hero" href="https://www.va.gov/sign-in/">Sign in to VA.gov</a>
            <a className="get-started" href="https://www.va.gov/getting-started-with-va/">Get started with VA</a>
          </div>
        </div>

        <a className="scroll-down" href="#more" aria-label="Scroll down"><Down size={23} strokeWidth={2.2} /></a>
        {bannerVisible && <aside className="announcement">
          <a href="https://department.va.gov/"><span>Learn how VA is putting Veterans first</span><ChevronRight size={18} /></a>
          <button onClick={() => setBannerVisible(false)} aria-label="Close announcement">×</button>
        </aside>}
      </section>
      <div className="below-hero" id="more" />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
