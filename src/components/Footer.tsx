import Container from './Container';
import { profile } from '@/data/profile';

const footerLinkClass = 'underline-offset-4 hover:text-white hover:underline';

export function Footer() {
  return (
    <footer className="w-full bg-zinc-800 text-xs text-zinc-400">
      <Container className="flex h-12 items-center justify-between gap-4">
        <p>&copy; {new Date().getFullYear()} Blessmore Ndlovu</p>
        <nav aria-label="Social" className="flex gap-4">
          <a
            href={profile.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className={footerLinkClass}
          >
            LinkedIn
          </a>
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className={footerLinkClass}
          >
            GitHub
          </a>
          <a
            href={profile.source}
            target="_blank"
            rel="noopener noreferrer"
            className={footerLinkClass}
          >
            Source
          </a>
        </nav>
      </Container>
    </footer>
  );
}
