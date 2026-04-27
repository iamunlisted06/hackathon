import Link from 'next/link';
import './Header.css';

export default function Header() {
  return (
    <header className="header glass-panel">
      <div className="container header-content">
        <div className="logo gradient-text">NutriSmart</div>
        <nav className="nav-links">
          <Link href="#dashboard" className="nav-link">Dashboard</Link>
          <Link href="#recommendations" className="nav-link">Meals</Link>
          <Link href="#habits" className="nav-link">Habits</Link>
        </nav>
        <button className="btn-primary">Sign In</button>
      </div>
    </header>
  );
}
