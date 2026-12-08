import type { ReactNode } from 'react';
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { MapPin } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import SectionLabel from './SectionLabel';

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

function ContactRow({ icon, label, value, href, external }: ContactRowProps) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="hover:bg-muted flex items-center gap-3 rounded-md border p-3 text-left transition-colors"
    >
      <span className="text-muted-foreground" aria-hidden="true">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-bold">{label}</span>
        <span className="text-muted-foreground break-all">{value}</span>
      </span>
    </a>
  );
}

export default function ContactDetails() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <SectionLabel>Direct</SectionLabel>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <ContactRow
          icon={<EnvelopeSimple size={18} />}
          label="Email"
          value={profile.email}
          href={`mailto:${profile.email}`}
        />
        <ContactRow
          icon={<LinkedinLogo size={18} />}
          label="LinkedIn"
          value={profile.linkedin.label}
          href={profile.linkedin.url}
          external
        />
        <ContactRow
          icon={<GithubLogo size={18} />}
          label="GitHub"
          value={profile.github.label}
          href={profile.github.url}
          external
        />
        <p className="text-muted-foreground flex items-center gap-1.5 pt-1">
          <MapPin aria-hidden="true" className="size-3.5" />
          Based in {profile.location}
        </p>
        <Button variant="brand" size="lg" asChild>
          <a href={profile.cv.url} download={profile.cv.fileName}>
            Download CV
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
