import { Camera, Award, Users, Shield } from 'lucide-react';

const fallbackStats = [
  { value: "500+", label: "Projects Completed", icon: Camera, description: "Across Texas" },
  { value: "10+", label: "Years Experience", icon: Award, description: "Of expertise" },
  { value: "200+", label: "Happy Clients", icon: Users, description: "And counting" },
  { value: "100%", label: "FAA Certified", icon: Shield, description: "Part 107 pilots" },
];

const StatsBar = () => {
  const stats = fallbackStats;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Trusted Performance, Proven Results
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our track record speaks for itself, delivering excellence across Texas
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat: any, index: number) => (
            <div key={index} className="bg-primary rounded-xl p-5 md:p-6 text-center group hover:shadow-xl transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-foreground/10 mb-4 group-hover:bg-primary-foreground/20 transition-colors">
                {stat.icon && <stat.icon className="h-6 w-6 text-primary-foreground" />}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1">{stat.value}</div>
              <div className="text-xs font-semibold text-primary-foreground/90 uppercase tracking-wide mb-1">{stat.label}</div>
              {stat.description && <div className="text-xs text-primary-foreground/60">{stat.description}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
