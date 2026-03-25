import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  image: string;
}

interface ServiceProcessCardsProps {
  title?: string;
  subtitle?: string;
  steps: ProcessStep[];
}

const ServiceProcessCards = ({ 
  title = "Our Process", 
  subtitle = "A streamlined workflow designed to deliver exceptional results.",
  steps 
}: ServiceProcessCardsProps) => {
  return (
    <section className="bg-muted/30 section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        {/* Horizontal scrolling cards on mobile, grid on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="overflow-hidden group hover:shadow-xl transition-all duration-300 relative"
            >
              {/* Background step number */}
              <span className="absolute top-2 right-3 text-[80px] font-bold text-muted-foreground/10 leading-none pointer-events-none select-none z-0">
                {step.step}
              </span>
              
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={step.image} 
                  alt={step.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Step badge */}
                <div className="absolute top-3 left-3 w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">{step.step}</span>
                </div>
              </div>
              
              <CardContent className="p-5 relative z-10">
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceProcessCards;
