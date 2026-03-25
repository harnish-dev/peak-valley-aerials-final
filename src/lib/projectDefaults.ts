// Default values and presets for project forms

export const DEFAULT_CONTACT = {
  email: 'projects@peakvalleyaerials.com',
  phone: '(281) 961-6324',
  showApprovalButton: true,
};

export const DEFAULT_NOTES = {
  coordinateSystem: 'NAD83 / UTM Zone 15N (EPSG:26915)',
  fileInstructions:
    'GeoTIFF files can be opened in QGIS, ArcGIS, or Global Mapper. Point clouds (.laz) require CloudCompare or similar software.',
  softwareRecommendations: ['QGIS (Free & Open Source)', 'CloudCompare (Free)', 'Pix4D (Professional)', 'Global Mapper'],
  additionalNotes:
    'Contact us if you need data exported in a different format or coordinate system. We can provide custom projections upon request.',
};

export const COMMON_DELIVERABLES = [
  'Orthomosaic',
  'Point Cloud',
  '360 Tours',
  'Progress Images',
  'Floor Plans',
  'LiDAR',
  'DSM/DTM',
  'Contour Maps',
  'Volumetric Analysis',
  '3D Model',
] as const;

export const COMMON_COORDINATE_SYSTEMS = [
  'NAD83 / UTM Zone 15N',
  'NAD83 / UTM Zone 14N',
  'NAD83 / UTM Zone 16N',
  'NAD83 / State Plane Texas South Central',
  'WGS 84',
  'WGS 84 / UTM Zone 15N',
] as const;

export const AREA_UNITS = ['acres', 'sq ft', 'sq m', 'hectares'] as const;
export const GSD_UNITS = ['cm/pixel', 'mm/pixel', 'in/pixel'] as const;
