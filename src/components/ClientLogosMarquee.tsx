import clientOthon from '@/assets/client-othon.png';
import clientJtMagen from '@/assets/client-jt-magen.png';
import clientCbre from '@/assets/client-cbre.png';
import clientBrr from '@/assets/client-brr.png';
import clientCardwellBeach from '@/assets/client-cardwell-beach.png';
import clientCapitalDev from '@/assets/client-capital-dev.png';
import clientHenderson from '@/assets/client-henderson.png';
import clientClaypoole from '@/assets/client-claypoole.png';
import clientCive from '@/assets/client-cive.png';

const ClientLogosMarquee = () => {
  const clients = [
    { name: "Othon Engineering", logo: clientOthon },
    { name: "JT Magen", logo: clientJtMagen },
    { name: "CBRE", logo: clientCbre },
    { name: "BRR Architecture", logo: clientBrr },
    { name: "Cardwell Beach", logo: clientCardwellBeach },
    { name: "Capital Development Partners", logo: clientCapitalDev },
    { name: "Henderson Engineers", logo: clientHenderson },
    { name: "Claypoole Group", logo: clientClaypoole },
    { name: "CIVE", logo: clientCive },
  ];

  // Duplicate for seamless loop
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-16 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-foreground mb-4">
          Trusted By Industry Leaders
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          We proudly serve some of the top construction, engineering, and real estate firms across Texas.
        </p>
      </div>
      
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none" />
        
        {/* Marquee container */}
        <div 
          className="flex items-center gap-16 animate-marquee-left"
          style={{ 
            animationDuration: '40s',
            width: 'max-content'
          }}
        >
          {duplicatedClients.map((client, index) => (
            <div 
              key={index}
              className="flex items-center justify-center px-10 py-5 cursor-default"
            >
              <img 
                src={client.logo} 
                alt={client.name} 
                className="h-20 md:h-24 w-auto max-w-[260px] object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogosMarquee;
