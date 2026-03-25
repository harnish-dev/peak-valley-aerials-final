import { useEffect, useRef } from 'react';

const TestimonialSection = () => {
  const jotformRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (jotformRef.current && !jotformRef.current.querySelector('script')) {
      const container = document.createElement('div');
      container.id = 'JFWebsiteWidget-019d0eb9aadd7424bc538f7d4946285ef1fd';
      jotformRef.current.appendChild(container);

      const script = document.createElement('script');
      script.src = 'https://www.jotform.com/website-widgets/embed/019d0eb9aadd7424bc538f7d4946285ef1fd';
      script.async = true;
      jotformRef.current.appendChild(script);
    }
  }, []);

  return (
    <section className="bg-background section-padding">
      <div className="container-custom">
        <div ref={jotformRef} />
      </div>
    </section>
  );
};

export default TestimonialSection;
