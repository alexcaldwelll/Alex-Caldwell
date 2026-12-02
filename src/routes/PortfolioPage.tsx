import { leadership, projects, research, type PortfolioEntry } from '../content/portfolio';
import '../styles/portfolio.css';

function PortfolioItem({ entry }: { entry: PortfolioEntry }) {
  return <article className="portfolio-item">
    <header>
      <h3>{entry.title}</h3>
      {entry.role && <p className="portfolio-role">{entry.role}</p>}
      {entry.date && <p className="portfolio-date">{entry.date}</p>}
    </header>
    <div className="portfolio-description">
      {entry.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {entry.links && <ul className="portfolio-links" aria-label={`${entry.title} links`}>
        {entry.links.map(link => <li key={link.href}><a href={link.href}>{link.label}<span aria-hidden="true"> ↗</span></a></li>)}
      </ul>}
    </div>
  </article>;
}

export function PortfolioPage() {
  return <div className="portfolio-page">
    <h1>Portfolio</h1>
    {[
      { title: 'Projects', entries: projects },
      { title: 'Research', entries: research },
      { title: 'Activities & leadership', entries: leadership },
    ].map(section => <section className="portfolio-section" key={section.title} aria-label={section.title}>
      <h2>{section.title}</h2>
      {section.entries.map(entry => <PortfolioItem key={entry.title} entry={entry} />)}
    </section>)}
  </div>;
}
