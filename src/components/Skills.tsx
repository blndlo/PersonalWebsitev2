import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionLabel from './SectionLabel';

const skills = [
  'AWS',
  'AWS CDK',
  'Terraform',
  'TypeScript',
  'React',
  'JavaScript',
  'Python',
  'Java',
  'Linux',
  'AI',
  'Networking',
  'Docker',
];

export default function Skills() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <SectionLabel>Tools &amp; Tech</SectionLabel>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge key={skill} variant="outline">
            {skill}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}
