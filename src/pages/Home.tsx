import './Home.css';
import { NavLink } from 'react-router-dom';
import { topNav } from '../data/navigation';

export default function Home() {
  return (
    <main className="home">
      <div className="home-hero">
        <h1 className="home-title">Leland Design</h1>
        <p className="home-subtitle">
          The home for Leland's design language, principles, components, and
          patterns. Everything you need to build cohesive experiences.
        </p>
      </div>
      <div className="home-grid">
        {topNav.map((item) => (
          <NavLink key={item.path} to={item.path} className="home-card">
            <h2 className="home-card-title">{item.label}</h2>
            <p className="home-card-description">
              {getCardDescription(item.label)}
            </p>
            <span className="home-card-arrow" aria-hidden="true">&rarr;</span>
          </NavLink>
        ))}
      </div>
    </main>
  );
}

function getCardDescription(label: string): string {
  switch (label) {
    case 'Design at Leland':
      return 'Our mission, principles, and how we think about design.';
    case 'Foundations':
      return 'Color, typography, spacing, and the building blocks of our visual language.';
    case 'Components':
      return 'Reusable UI elements that make up the Leland product experience.';
    case 'Patterns':
      return 'Common interaction patterns and best practices for consistent experiences.';
    case 'Resources':
      return 'Design tokens, Figma libraries, and tools to get started.';
    default:
      return '';
  }
}
