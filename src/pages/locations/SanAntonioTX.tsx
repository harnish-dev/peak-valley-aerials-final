import LocationPage from '@/components/LocationPage';
import townhomeComplex from '@/assets/townhome-complex.jpg';
import pvaProject3 from '@/assets/pva-project-3.jpg';
import pvaProject4 from '@/assets/pva-project-4.jpg';
import pvaProject5 from '@/assets/pva-project-5.jpg';
import marquee8 from '@/assets/marquee-8.jpg';
import marquee10 from '@/assets/marquee-10.jpg';
import marquee12 from '@/assets/marquee-12.jpg';
import marquee16 from '@/assets/marquee-16.jpg';
import benefitSafety from '@/assets/benefit-safety.jpg';
import indoorDroneInspection from '@/assets/indoor-drone-inspection.jpg';

const SanAntonioTX = () => {
  return (
    <LocationPage
      city="San Antonio"
      region="Greater San Antonio Area"
      description="Peak Valley Aerials provides comprehensive drone photography, photogrammetry, and mapping services to San Antonio and South Texas. Our FAA-certified team delivers professional aerial imagery for construction, real estate, military installations, and infrastructure projects across the Alamo City."
      heroImage={townhomeComplex}
      galleryImages={[
        { src: pvaProject3, alt: "San Antonio construction progress aerial" },
        { src: marquee8, alt: "San Antonio development aerial view" },
        { src: pvaProject4, alt: "San Antonio commercial documentation" },
        { src: marquee10, alt: "San Antonio orthomosaic map" },
        { src: marquee12, alt: "San Antonio commercial aerial" },
        { src: benefitSafety, alt: "San Antonio infrastructure inspection" },
        { src: marquee16, alt: "San Antonio property aerial view" },
        { src: pvaProject5, alt: "San Antonio industrial aerial photography" },
      ]}
      cityDescription="San Antonio is the seventh-largest city in the United States, with a diverse economy spanning military, healthcare, tourism, and a rapidly growing construction sector. Peak Valley Aerials provides San Antonio and surrounding communities with professional drone photography and mapping services. From downtown Riverwalk developments to suburban master-planned communities in New Braunfels and Boerne, our aerial photography and photogrammetry services support the full range of San Antonio's development and real estate needs."
      highlights={[
        "Serving San Antonio and the greater South Texas region",
        "Construction progress documentation for residential and commercial developments",
        "Real estate aerial photography and marketing for the San Antonio market",
        "Photogrammetry and mapping services for land development",
        "Infrastructure inspection and documentation services",
        "Experience working near military airspace (Lackland, Randolph, Fort Sam Houston)",
        "Industrial facility documentation and inspection",
        "Coverage from New Braunfels to Boerne, Seguin to Castroville",
      ]}
      neighborhoodsServed={[
        "Downtown SA", "Alamo Heights", "Stone Oak", "The Dominion",
        "Helotes", "Boerne", "New Braunfels", "Schertz",
        "Converse", "Live Oak", "Universal City", "Cibolo",
        "Seguin", "Canyon Lake", "Bulverde", "Fair Oaks Ranch",
        "Leon Valley", "Windcrest", "Selma", "Garden Ridge",
      ]}
    />
  );
};

export default SanAntonioTX;
