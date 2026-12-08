import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionLabel from './SectionLabel';

const skillGroups = [
  { label: 'Cloud & IaC', items: ['AWS', 'AWS CDK', 'Terraform'] },
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'Platforms & Ops', items: ['Linux', 'Docker', 'Networking'] },
  { label: 'Web & AI', items: ['React', 'AI'] },
];

export default function Skills() {
  return (
    <Card>
      <CardHeader>
        <SectionLabel>Tools &amp; Tech</SectionLabel>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map(({ label, items }) => (
            <div key={label} className="flex flex-col gap-2">
              <dt className="text-muted-foreground text-xs">{label}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
