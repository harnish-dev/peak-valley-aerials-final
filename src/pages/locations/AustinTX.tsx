import LocationPage from '@/components/LocationPage';
import austinSkyline from '@/assets/austin-skyline-aerial.jpg';
import pvaProject1 from '@/assets/pva-project-1.jpg';
import pvaProject6 from '@/assets/pva-project-6.jpg';
import pvaProject7 from '@/assets/pva-project-7.jpg';
import marquee7 from '@/assets/marquee-7.jpg';
import marquee9 from '@/assets/marquee-9.jpg';
import marquee11 from '@/assets/marquee-11.jpg';
import marquee15 from '@/assets/marquee-15.jpg';
import benefitRealestate from '@/assets/benefit-realestate-marketing.jpg';
import benefitSiteSurveys from '@/assets/benefit-site-surveys.jpg';

const AustinTX = () => {
  return (
    <LocationPage
      city="Austin"
      region="Greater Austin Area"
      description="Peak Valley Aerials brings professional drone photography and aerial mapping services to Austin and Central Texas. From construction progress tracking to real estate marketing, our FAA-certified pilots deliver exceptional aerial imagery for Austin's booming development market."
      heroImage={austinSkyline}
      galleryImages={[
        { src: pvaProject1, alt: "Austin commercial development aerial" },
        { src: marquee7, alt: "Austin aerial photography project" },
        { src: pvaProject6, alt: "Austin construction documentation" },
        { src: marquee9, alt: "Austin orthomosaic mapping" },
        { src: marquee11, alt: "Austin neighborhood aerial view" },
        { src: benefitRealestate, alt: "Austin real estate aerial marketing" },
        { src: marquee15, alt: "Austin commercial strip aerial" },
        { src: pvaProject7, alt: "Austin residential aerial photography" },
      ]}
      cityDescription="Austin is one of the fastest-growing cities in America, with a thriving tech industry and an explosive construction market. Peak Valley Aerials serves Austin's unique needs with professional drone photography, photogrammetry, and mapping services. Whether you're developing in downtown Austin, building in the Hill Country suburbs, or managing infrastructure projects along the I-35 corridor, our team delivers the aerial data and imagery you need to document progress, market properties, and make informed decisions."
      highlights={[
        "Serving Austin and the greater Central Texas corridor",
        "Construction documentation for Austin's booming development market",
        "Real estate aerial photography for luxury homes and commercial properties",
        "Photogrammetry and topographic mapping for Hill Country terrain",
        "Infrastructure and utility inspection services",
        "Site survey and land development documentation",
        "Experience with Austin-Bergstrom and Camp Mabry airspace coordination",
        "Coverage from Georgetown to San Marcos, Dripping Springs to Pflugerville",
      ]}
      neighborhoodsServed={[
        "Downtown Austin", "South Congress", "East Austin", "West Lake Hills",
        "Round Rock", "Cedar Park", "Georgetown", "Pflugerville",
        "Leander", "Bee Cave", "Lakeway", "Dripping Springs",
        "Kyle", "Buda", "San Marcos", "Bastrop",
        "Manor", "Hutto", "Taylor", "Liberty Hill",
      ]}
    />
  );
};

export default AustinTX;
