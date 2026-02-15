import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from './Section';
import { heroContent } from '@/content/eventlyContent';

export function HeroSection() {
  const handleDownloadClick = () => {
    const element = document.querySelector('#download');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLearnMoreClick = () => {
    const element = document.querySelector('#program');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6 md:space-y-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            {heroContent.headline}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl">
            {heroContent.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={handleDownloadClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base"
            >
              {heroContent.ctaPrimary}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleLearnMoreClick}
              className="text-base"
            >
              {heroContent.ctaSecondary}
            </Button>
          </div>
        </div>
        <div className="relative animate-fade-in">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
          <img 
            src="/assets/generated/evently-hero-illustration.dim_1400x900.png" 
            alt="Evently app showcasing event discovery and creation" 
            className="relative rounded-2xl shadow-medium w-full h-auto"
          />
        </div>
      </div>
    </Section>
  );
}
