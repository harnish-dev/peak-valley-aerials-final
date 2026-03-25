// Peak Valley Aerials - Real project images
import pvaLogo from '@/assets/pva-logo.png';
import pvaProject1 from '@/assets/pva-project-1.jpg';
import pvaProject2 from '@/assets/pva-project-2.jpg';
import pvaProject3 from '@/assets/pva-project-3.jpg';
import pvaProject4 from '@/assets/pva-project-4.jpg';
import pvaProject5 from '@/assets/pva-project-5.jpg';
import pvaProject6 from '@/assets/pva-project-6.jpg';
import pvaProject7 from '@/assets/pva-project-7.jpg';
import pvaAerial1 from '@/assets/pva-aerial-1.jpg';
import pvaOrthomosaic from '@/assets/pva-orthomosaic.jpg';
import pvaPhotogrammetry from '@/assets/pva-photogrammetry.jpg';
import pvaMapping from '@/assets/pva-mapping.png';

export const pvaImages = {
  logo: pvaLogo,
  aerial: {
    constructionProgress: pvaProject3,
    realEstate: pvaProject7,
    landscape: pvaAerial1,
    industrial: pvaProject2,
    cityscape: pvaProject1,
  },
  drone: {
    mavic: pvaAerial1,
    inspire: pvaProject6,
    matrice: pvaProject5,
  },
  photogrammetry: {
    orthomosaic: pvaOrthomosaic,
    model3d: pvaPhotogrammetry,
    terrain: pvaMapping,
  },
  construction: {
    siteProgress: pvaProject3,
    documentation: pvaProject4,
    inspection: pvaProject5,
    progress2: pvaProject6,
  },
  realEstate: {
    luxury: pvaProject7,
    commercial: pvaProject1,
    residential: pvaProject2,
  },
  lidar: {
    scan: pvaMapping,
    pointCloud: pvaPhotogrammetry,
  },
  hero: {
    main: pvaProject1,
    secondary: pvaAerial1,
  },
  team: {
    brian: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop",
    crew1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    crew2: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop",
  },
};

export default pvaImages;
