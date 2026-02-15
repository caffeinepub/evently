import { MapPin, Users, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Event } from '@/data/events';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const isPaid = event.price !== 'Free';

  return (
    <Card className="h-full hover:shadow-medium transition-shadow duration-300">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <Badge variant="secondary" className="text-xs font-medium">
            {event.category}
          </Badge>
          <Badge 
            variant={isPaid ? "default" : "outline"}
            className={isPaid ? "bg-primary text-primary-foreground" : ""}
          >
            {event.price}
          </Badge>
        </div>
        <CardTitle className="text-xl leading-tight">{event.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {event.description}
        </p>
        
        <div className="space-y-2 pt-2 border-t">
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground">Organizer:</span>
            <span className="font-medium">{event.organizer}</span>
          </div>
          
          <div className="flex items-start gap-2 text-sm">
            <Tag className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="text-muted-foreground">Includes:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {event.included.map((item) => (
                  <Badge key={item} variant="outline" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="text-muted-foreground">Venue:</span>
              <span className="font-medium ml-1">{event.venue}</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {event.amenities.map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
