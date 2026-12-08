import { NavLink } from 'react-router-dom';

import { Button } from '@/components/ui/button';

const navItems = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <nav aria-label="Main">
      <div className="flex gap-0.5 sm:gap-2">
        {/* NavLink sets aria-current="page" on the active route */}
        {navItems.map(({ to, label }) => (
          <Button
            key={to}
            variant="ghost"
            className="h-10 px-2 text-white decoration-emerald-400 decoration-2 underline-offset-[6px] hover:bg-white/10 hover:text-white aria-[current=page]:underline sm:px-3"
            asChild
          >
            <NavLink to={to}>{label}</NavLink>
          </Button>
        ))}
      </div>
    </nav>
  );
}
