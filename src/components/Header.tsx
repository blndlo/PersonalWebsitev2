import { Link } from 'react-router-dom';

import Container from './Container';
import Navbar from './Navbar';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="w-full bg-zinc-800 text-white">
      <Container className="flex h-14 items-center justify-between gap-2">
        <Link to="/about" className="text-lg font-bold">
          <span aria-hidden="true" className="text-emerald-400">
            ~/
          </span>
          bn<span className="sr-only"> (Blessmore Ndlovu, home)</span>
        </Link>
        <div className="flex items-center">
          <Navbar />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
