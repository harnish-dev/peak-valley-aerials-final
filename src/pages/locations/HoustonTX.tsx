import LocationPage from '@/components/LocationPage';
import galleriahighrise from '@/assets/galleria-highrise.jpg';
import pvaProject1 from '@/assets/pva-project-1.jpg';
import pvaProject3 from '@/assets/pva-project-3.jpg';
import pvaProject7 from '@/assets/pva-project-7.jpg';
import marquee1 from '@/assets/marquee-1.jpg';
import marquee2 from '@/assets/marquee-2.jpg';
import marquee5 from '@/assets/marquee-5.jpg';
import marquee13 from '@/assets/marquee-13.jpg';
import heightsSkyline from '@/assets/heights-skyline.jpg';
import constructionLivingston from '@/assets/construction-livingston.jpg';

const HoustonTX = () => {
  return (
    <LocationPage
      city="Houston"
      region="Greater Houston Area"
      description="Peak Valley Aerials is your trusted partner for professional drone photography, photogrammetry, and LiDAR services in Houston and the greater metropolitan area. From construction documentation to real estate marketing, we deliver stunning aerial visuals and precise data for every project."
      heroImage={galleriahighrise}
      galleryImages={[
        { src: pvaProject1, alt: "Houston commercial drone photography" },
        { src: marquee1, alt: "Houston apartment complex aerial view" },
        { src: pvaProject3, alt: "Houston construction progress documentation" },
        { src: marquee2, alt: "Houston residential aerial photography" },
        { src: marquee13, alt: "Houston high-rise aerial photography" },
        { src: heightsSkyline, alt: "Houston Heights skyline aerial" },
        { src: marquee5, alt: "Houston commercial building aerial" },
        { src: pvaProject7, alt: "Houston real estate aerial photography" },
      ]}
      cityDescription="Houston is the fourth-largest city in the United States and home to one of the most active construction markets in the country. Peak Valley Aerials has been serving Houston-area clients since our founding, providing professional drone photography, photogrammetry, GIS services, and mapping solutions. From the Energy Corridor to the Medical Center, from downtown high-rises to suburban developments, we capture aerial imagery that helps construction companies track progress, real estate agents market properties, and engineers document infrastructure projects across the greater Houston metro."
      highlights={[
        "Houston-based team with local market expertise and knowledge",
        "Construction progress documentation for major Houston developers",
        "Real estate aerial photography and video for residential and commercial properties",
        "Photogrammetry mapping and orthomosaic generation for site surveys",
        "LiDAR scanning for infrastructure and industrial projects",
        "Fast turnaround with flexible scheduling for Houston-area clients",
        "Experience with Houston's controlled airspace and LAANC authorizations",
        "Serving clients from Katy to Pearland, The Woodlands to Sugar Land",
      ]}
      neighborhoodsServed={[
        "Downtown Houston", "Midtown", "The Heights", "Montrose",
        "River Oaks", "Galleria", "Memorial", "Energy Corridor",
        "Katy", "Sugar Land", "The Woodlands", "Pearland",
        "Clear Lake", "Pasadena", "Cypress", "Spring",
        "Tomball", "Humble", "League City", "Missouri City",
      ]}
    />
  );
};

export default HoustonTX;
