import { Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from './Section';
import { downloadContent } from '@/content/eventlyContent';

export function DownloadSection() {
  return (
    <Section id="download" background="accent">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Smartphone className="h-4 w-4" />
            Mobile App
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {downloadContent.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {downloadContent.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {downloadContent.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <img 
            src="/assets/generated/play-store-badge.dim_600x200.png" 
            alt="Get it on Google Play" 
            className="w-full max-w-xs h-auto"
          />
        </div>
      </div>
    </Section>
  );
}
