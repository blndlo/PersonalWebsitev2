import { ArrowUpRight } from 'lucide-react';

import { Card, CardHeader, CardContent } from '@/components/ui/card';
import SectionLabel from './SectionLabel';

// Issue years from the public Credly profile; newest first.
const certifications = [
  {
    issuer: 'HashiCorp',
    name: 'Terraform Associate (003)',
    year: 2025,
    url: 'https://www.credly.com/badges/bf273827-22fd-4da8-bf2e-25974512b5d4/public_url',
  },
  {
    issuer: 'AWS',
    name: 'Certified AI Practitioner',
    year: 2025,
    url: 'https://www.credly.com/badges/d8ba4e3e-978f-4850-9f25-7965d88099f8/public_url',
  },
  {
    issuer: 'AWS',
    name: 'Certified Developer – Associate',
    year: 2025,
    url: 'https://www.credly.com/badges/48274ba0-32d9-45ac-b742-9f1a5a70320c/public_url',
  },
  {
    issuer: 'Python Institute',
    name: 'PCEP™ Certified Entry-Level Python Programmer',
    year: 2024,
    url: 'https://www.credly.com/badges/440c3d22-4467-4f93-911d-133f3e43b973/public_url',
  },
  {
    issuer: 'AWS',
    name: 'Certified Solutions Architect – Associate',
    year: 2024,
    url: 'https://www.credly.com/badges/e343b49c-46eb-4269-a967-c49f80c962c9/public_url',
  },
  {
    issuer: 'AWS Support',
    name: 'CloudWatch Subject Matter Expert',
    year: 2023,
    url: 'https://www.credly.com/badges/5d146dbc-68a4-463e-b142-d3c18e7bfa3a/public_url',
  },
  {
    issuer: 'Oracle',
    name: 'Certified Associate, Java SE 8 Programmer',
    year: 2018,
    url: 'https://www.credly.com/badges/18cbf9de-a1d4-4bdd-b4ae-c2bc805e596a/public_url',
  },
];

export default function Certifications() {
  return (
    <Card>
      <CardHeader>
        <SectionLabel>Certifications</SectionLabel>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 md:grid-cols-2">
          {certifications.map(({ issuer, name, year, url }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:bg-muted/50 group flex h-full items-start justify-between gap-3 rounded-md border p-3 transition-colors"
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-muted-foreground text-xs">
                    {issuer} · {year}
                  </span>
                  <span className="font-medium">{name}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-muted-foreground group-hover:text-foreground mt-0.5 size-4 shrink-0"
                />
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
