import { Link } from 'react-router-dom';

import Container from './Container';
import Navbar from './Navbar';

export default function Header() {
  return (
    <header className="w-full bg-zinc-800 text-white">
      <Container className="flex h-14 items-center justify-between">
        <Link to="/about" className="text-lg font-bold">
          BN<span className="sr-only"> (Blessmore Ndlovu, home)</span>
        </Link>
        <Navbar />
      </Container>
    </header>
  );
}
