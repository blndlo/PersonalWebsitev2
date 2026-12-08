import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionLabel from './SectionLabel';

const interests = ['Anime', 'Baking', 'Football', 'Travelling', 'Cooking'];

export default function Interests() {
  return (
    <Card>
      <CardHeader>
        <SectionLabel>Outside of work</SectionLabel>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {interests.map((interest) => (
          <Badge key={interest} variant="outline">
            {interest}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}
