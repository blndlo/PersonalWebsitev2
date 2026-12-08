import { ArrowUpRight, MapPin } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import guzo1 from '../assets/guzo1_compressed.jpg';
import { profile } from '@/data/profile';

const linkBadgeClass = 'h-auto py-1.5';

export default function HomePicture() {
  return (
    <Card className="w-full max-w-xs lg:max-w-none">
      <CardContent className="flex flex-col gap-3">
        <img
          src={guzo1}
          alt="Blessmore Ndlovu"
          width={2048}
          height={1871}
          className="h-auto w-full rounded-md object-cover"
        />
        <p className="text-muted-foreground flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="size-3.5" />
          {profile.location}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className={linkBadgeClass} asChild>
            <a target="_blank" rel="noopener noreferrer" href={profile.linkedin.url}>
              LinkedIn <ArrowUpRight data-icon="inline-end" />
            </a>
          </Badge>
          <Badge variant="outline" className={linkBadgeClass} asChild>
            <a target="_blank" rel="noopener noreferrer" href={profile.github.url}>
              GitHub <ArrowUpRight data-icon="inline-end" />
            </a>
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
