import PageMeta from '@/components/PageMeta';
import { useState, useCallback } from 'react';
import Layout from '@/components/Layout';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { usePageContent } from '@/hooks/usePageContent';

// Aerial & Drone
import aerialHero from '@/assets/aerial-hero.jpg';
import aerial4k from '@/assets/aerial-4k.jpg';
import aerialConstruction from '@/assets/aerial-construction-progress.jpg';
import aerialRealEstate from '@/assets/aerial-real-estate.jpg';
import aerialEvent from '@/assets/aerial-event.jpg';
import aerialProfEquip from '@/assets/aerial-professional-equip.jpg';
import pvaAerial1 from '@/assets/pva-aerial-1.jpg';
import pilotAction from '@/assets/pilot-action-drone.jpg';
import controllerCloseup from '@/assets/controller-closeup.jpg';
import indoorDrone from '@/assets/indoor-drone-inspection.jpg';

// Construction & Infrastructure
import constructionLivingston from '@/assets/construction-livingston.jpg';
import constructionGreenhouse from '@/assets/construction-greenhouse.jpg';
import constructionMccue from '@/assets/construction-mccue.jpg';
import infrastructureOverpass from '@/assets/infrastructure-overpass.jpg';
import livingtonEarthwork from '@/assets/livingston-earthwork.jpg';
import mccueAlternate from '@/assets/mccue-alternate-angle.jpg';
import mccueExcavation from '@/assets/mccue-early-excavation.jpg';
import greenhouseFraming from '@/assets/greenhouse-framing-detail.jpg';
import craneCloseup from '@/assets/crane-closeup.jpg';
import benefitConstruction from '@/assets/benefit-construction-progress.jpg';
import benefitSafety from '@/assets/benefit-safety.jpg';

// Real Estate & Commercial
import galleriaHighrise from '@/assets/galleria-highrise.jpg';
import heightsSkyline from '@/assets/heights-skyline.jpg';
import townhomeComplex from '@/assets/townhome-complex.jpg';
import townhomesEuropean from '@/assets/townhomes-european.jpg';
import retailInterior from '@/assets/retail-interior.jpg';
import benefitRealestate from '@/assets/benefit-realestate-marketing.jpg';
import landDevelopment from '@/assets/land-development.jpg';

// Ground Photography
import groundHero from '@/assets/ground-hero.jpg';
import groundInterior from '@/assets/ground-interior.jpg';
import ground360 from '@/assets/ground-360.jpg';
import groundCapture from '@/assets/ground-capture.jpg';
import groundSiteAssess from '@/assets/ground-site-assessment.jpg';
import groundTimelapse from '@/assets/ground-timelapse.jpg';
import groundWalkthrough from '@/assets/ground-video-walkthrough.jpg';

// Photogrammetry & GIS
import photogrammetryHero from '@/assets/photogrammetry-hero.jpg';
import photogrammetryVolumetric from '@/assets/photogrammetry-volumetric.jpg';
import pvaOrthomosaic from '@/assets/pva-orthomosaic.jpg';
import pvaPhotogrammetry from '@/assets/pva-photogrammetry.jpg';
import gisHero from '@/assets/gis-hero.jpg';
import gisSpatial from '@/assets/gis-spatial.jpg';
import gisUrbanPlanning from '@/assets/gis-urban-planning.jpg';
import gisEnvironmental from '@/assets/gis-environmental.jpg';

// City & Skyline
import austinSkyline from '@/assets/austin-skyline-aerial.jpg';
import austinDowntown from '@/assets/austin-downtown-aerial.jpg';
import globalHoustonTwilight from '@/assets/global-houston-twilight.jpg';

// Projects
import pvaProject1 from '@/assets/pva-project-1.jpg';
import pvaProject2 from '@/assets/pva-project-2.jpg';
import pvaProject3 from '@/assets/pva-project-3.jpg';
import pvaProject4 from '@/assets/pva-project-4.jpg';
import pvaProject5 from '@/assets/pva-project-5.jpg';
import pvaProject6 from '@/assets/pva-project-6.jpg';
import pvaProject7 from '@/assets/pva-project-7.jpg';

// Why PVA & About
import whyPva1 from '@/assets/why-pva-1.jpg';
import whyPva2 from '@/assets/why-pva-2.jpg';
import whyPva3 from '@/assets/why-pva-3.jpg';
import whyPva4 from '@/assets/why-pva-4.jpg';
import aboutHero from '@/assets/about-hero.jpg';

const galleryImages = [
  { src: aerialHero, alt: 'Aerial photography overview' },
  { src: constructionLivingston, alt: 'Construction progress - Livingston' },
  { src: groundHero, alt: 'Ground photography services' },
  { src: galleriaHighrise, alt: 'Galleria highrise aerial' },
  { src: photogrammetryHero, alt: 'Photogrammetry mapping' },
  { src: austinSkyline, alt: 'Austin skyline aerial' },
  { src: pvaProject1, alt: 'Project showcase - aerial documentation' },
  { src: infrastructureOverpass, alt: 'Infrastructure overpass aerial' },
  { src: globalHoustonTwilight, alt: 'Houston twilight aerial' },
  { src: constructionGreenhouse, alt: 'Greenhouse construction aerial' },
  { src: gisHero, alt: 'GIS services overview' },
  { src: aerialConstruction, alt: 'Construction progress aerial' },
  { src: pvaProject2, alt: 'Project showcase - site documentation' },
  { src: heightsSkyline, alt: 'Heights skyline aerial' },
  { src: groundInterior, alt: 'Interior ground photography' },
  { src: pvaOrthomosaic, alt: 'Orthomosaic mapping' },
  { src: townhomeComplex, alt: 'Townhome complex aerial' },
  { src: aerialRealEstate, alt: 'Real estate aerial photography' },
  { src: pvaProject3, alt: 'Project showcase - construction monitoring' },
  { src: mccueAlternate, alt: 'McCue project alternate angle' },
  { src: gisSpatial, alt: 'GIS spatial analysis' },
  { src: austinDowntown, alt: 'Austin downtown aerial' },
  { src: constructionMccue, alt: 'McCue construction progress' },
  { src: ground360, alt: '360-degree ground photography' },
  { src: pvaProject4, alt: 'Project showcase - commercial aerial' },
  { src: pilotAction, alt: 'Drone pilot in action' },
  { src: photogrammetryVolumetric, alt: 'Volumetric photogrammetry' },
  { src: aerialEvent, alt: 'Aerial event photography' },
  { src: livingtonEarthwork, alt: 'Livingston earthwork aerial' },
  { src: townhomesEuropean, alt: 'European-style townhomes aerial' },
  { src: pvaProject5, alt: 'Project showcase - industrial' },
  { src: greenhouseFraming, alt: 'Greenhouse framing detail' },
  { src: gisUrbanPlanning, alt: 'GIS urban planning' },
  { src: aerial4k, alt: '4K aerial photography' },
  { src: landDevelopment, alt: 'Land development aerial' },
  { src: groundCapture, alt: 'Ground photography capture' },
  { src: pvaProject6, alt: 'Project showcase - mapping' },
  { src: craneCloseup, alt: 'Construction crane closeup' },
  { src: indoorDrone, alt: 'Indoor drone inspection' },
  { src: benefitConstruction, alt: 'Construction progress benefits' },
  { src: pvaProject7, alt: 'Project showcase - residential' },
  { src: mccueExcavation, alt: 'McCue early excavation' },
  { src: retailInterior, alt: 'Retail interior photography' },
  { src: gisEnvironmental, alt: 'GIS environmental mapping' },
  { src: controllerCloseup, alt: 'Drone controller closeup' },
  { src: pvaAerial1, alt: 'Professional aerial capture' },
  { src: benefitRealestate, alt: 'Real estate marketing aerial' },
  { src: groundSiteAssess, alt: 'Ground site assessment' },
  { src: whyPva1, alt: 'Peak Valley Aerials at work' },
  { src: pvaPhotogrammetry, alt: 'Photogrammetry processing' },
  { src: benefitSafety, alt: 'Safety inspection aerial' },
  { src: groundTimelapse, alt: 'Timelapse photography' },
  { src: whyPva2, alt: 'Precision drone operations' },
  { src: aboutHero, alt: 'Peak Valley Aerials team' },
  { src: groundWalkthrough, alt: 'Video walkthrough capture' },
  { src: whyPva3, alt: 'Professional aerial services' },
  { src: aerialProfEquip, alt: 'Professional drone equipment' },
  { src: whyPva4, alt: 'Drone technology showcase' },
];

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const { data: pageData } = usePageContent('gallery');

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  return (
    <Layout>
      <PageMeta title={pageData?.meta_title || "Drone Photography Gallery - Peak Valley Aerials Portfolio"} description={pageData?.meta_description || "Browse our gallery of aerial photography, drone videography, photogrammetry maps, and 3D models from projects across Houston and Texas."} />
      {/* Hero */}
      <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 bg-primary">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            {pageData?.hero_heading || 'Our Gallery'}
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            {pageData?.hero_subheading || 'A visual showcase of our aerial and ground photography work across Texas.'}
          </p>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-8 md:py-12 bg-background">
        <div className="px-2 sm:px-4 md:px-6 lg:px-8 max-w-[1800px] mx-auto">
          <div className="columns-2 md:columns-3 gap-2 sm:gap-3 md:gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="mb-2 sm:mb-3 md:mb-4 break-inside-avoid cursor-pointer group"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading={index < 8 ? 'eager' : 'lazy'}
                    decoding={index < 8 ? 'sync' : 'async'}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={galleryImages.map((img) => ({ src: img.src, alt: img.alt }))}
      />
    </Layout>
  );
};

export default Gallery;
