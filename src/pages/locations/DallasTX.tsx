import LocationPage from '@/components/LocationPage';
import constructionLivingston from '@/assets/construction-livingston.jpg';
import pvaProject2 from '@/assets/pva-project-2.jpg';
import pvaProject4 from '@/assets/pva-project-4.jpg';
import pvaProject5 from '@/assets/pva-project-5.jpg';
import marquee3 from '@/assets/marquee-3.jpg';
import marquee4 from '@/assets/marquee-4.jpg';
import marquee6 from '@/assets/marquee-6.jpg';
import marquee14 from '@/assets/marquee-14.jpg';
import benefitConstruction from '@/assets/benefit-construction-progress.jpg';
import commercialWorkspace from '@/assets/commercial-workspace.jpg';

const DallasTX = () => {
  return (
    <LocationPage
      city="Dallas"
      region="Dallas-Fort Worth Metroplex"
      description="Peak Valley Aerials delivers expert drone photography, photogrammetry, and mapping services throughout Dallas and the DFW Metroplex. Our FAA-certified team captures high-resolution aerial imagery for construction, real estate, and commercial projects across North Texas."
      heroImage={constructionLivingston}
      galleryImages={[
        { src: pvaProject2, alt: "Dallas construction site aerial photography" },
        { src: marquee3, alt: "Dallas residential development aerial view" },
        { src: pvaProject4, alt: "Dallas commercial project documentation" },
        { src: marquee6, alt: "Dallas aerial complex overview" },
        { src: marquee14, alt: "Dallas apartment development aerial" },
        { src: benefitConstruction, alt: "Dallas construction progress monitoring" },
        { src: commercialWorkspace, alt: "Dallas commercial property aerial" },
        { src: pvaProject5, alt: "Dallas infrastructure inspection" },
      ]}
      cityDescription="Dallas and the DFW Metroplex represent one of the fastest-growing metropolitan areas in the nation, with booming construction and real estate markets. Peak Valley Aerials serves Dallas-area clients with the same professionalism and quality we're known for in Houston. From downtown Dallas high-rises to suburban developments in Frisco, Plano, and Arlington, our drone photography and mapping services help construction companies, developers, and real estate professionals capture stunning aerial perspectives and precise geospatial data."
      highlights={[
        "Serving the entire DFW Metroplex including Dallas, Fort Worth, and surrounding suburbs",
        "Construction progress monitoring for major North Texas developments",
        "Real estate aerial photography for the competitive DFW market",
        "Photogrammetry and 3D mapping for land development and site surveys",
        "Experience with Dallas-area airspace and controlled zones",
        "Infrastructure inspection and documentation services",
        "Commercial and industrial property aerial photography",
        "Flexible scheduling with rapid deployment across the Metroplex",
      ]}
      neighborhoodsServed={[
        "Downtown Dallas", "Uptown", "Deep Ellum", "Oak Lawn",
        "Fort Worth", "Arlington", "Plano", "Frisco",
        "McKinney", "Allen", "Richardson", "Irving",
        "Grand Prairie", "Garland", "Mesquite", "Carrollton",
        "Denton", "Lewisville", "Flower Mound", "Southlake",
      ]}
    />
  );
};

export default DallasTX;
