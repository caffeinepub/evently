import { Compass, Users, Sparkles, Settings } from 'lucide-react';
import { Section } from './Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { features } from '@/content/eventlyContent';

const iconMap = {
  discover: Compass,
  connect: Users,
  create: Sparkles,
  manage: Settings
};

export function FeaturesSection() {
  return (
    <Section id="about">
      <div className="space-y-16">
        {features.map((feature, index) => {
          const Icon = iconMap[feature.id as keyof typeof iconMap];
          const isEven = index % 2 === 0;

          return (
            <div 
              key={feature.id}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              <Card className={`${isEven ? '' : 'lg:col-start-2'} border-2`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                  </div>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {feature.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="rounded-full bg-primary/20 p-1 mt-0.5">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </div>
                        <span className="text-sm text-foreground/90">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-2xl" />
                  <div className="relative bg-card rounded-2xl p-8 shadow-soft border">
                    <Icon className="h-16 w-16 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
