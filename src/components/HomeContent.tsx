import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import PageHeader from './PageHeader';

export default function HomeContent() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Blessmore Ndlovu"
        subtitle="Cloud Engineer · Networking · Infrastructure as Code"
      />

      <div className="font-prose flex max-w-[68ch] flex-col gap-4 text-[15px]/relaxed">
        <p>
          Cloud engineer and network specialist based in Cape Town. I specialize in cloud
          networking, infrastructure automation and operational excellence, helping organizations
          build and run reliable, scalable systems.
        </p>
        <p>
          My background spans enterprise networking, AWS and software engineering, and I build
          solutions that bridge the gap between infrastructure and code.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="brand" size="lg" asChild>
          <a href={profile.cv.url} download={profile.cv.fileName}>
            Download CV
          </a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link to="/contact">Contact</Link>
        </Button>
      </div>
    </div>
  );
}
