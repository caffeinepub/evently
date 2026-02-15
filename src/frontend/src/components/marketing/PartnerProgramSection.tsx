import { Handshake, ArrowRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from './Section';
import { partnerContent } from '@/content/eventlyContent';

export function PartnerProgramSection() {
  return (
    <Section id="partner" background="muted">
      <Card className="border-2">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mx-auto">
            <Handshake className="h-4 w-4" />
            {partnerContent.title}
          </div>
          <CardTitle className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {partnerContent.subtitle}
          </CardTitle>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {partnerContent.description}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-accent/20 border border-accent/30 rounded-lg p-6 text-center">
            <p className="text-lg font-medium">
              {partnerContent.pitch}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {partnerContent.ctaPrimary}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
            >
              <Info className="mr-2 h-5 w-5" />
              {partnerContent.ctaSecondary}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Section>
  );
}
