import { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Printer, FileText, CheckSquare, Camera, Settings, HelpCircle, ArrowRight } from 'lucide-react';

const ClientDocumentation = () => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrint = () => {
    window.print();
  };

  const CheckItem = ({ id, label }: { id: string; label: string }) => (
    <label className="flex items-center gap-3 cursor-pointer py-1.5 hover:bg-muted/50 px-2 rounded transition-colors">
      <input
        type="checkbox"
        checked={checkedItems[id] || false}
        onChange={() => toggleCheck(id)}
        className="w-5 h-5 rounded border-border accent-primary"
      />
      <span className={checkedItems[id] ? 'line-through text-muted-foreground' : ''}>{label}</span>
    </label>
  );

  return (
    <Layout>
      {/* Print Styles */}
      <style>{`
        @media print {
          nav, footer, .no-print { display: none !important; }
          .print-break { page-break-before: always; }
          body { font-size: 12pt; }
        }
      `}</style>

      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Website Content & Technical Requirements</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Prepared for Peak Valley Aerials • February 8, 2026
            </p>
            <Button onClick={handlePrint} size="lg" className="no-print">
              <Printer className="w-5 h-5 mr-2" />
              Print / Download PDF
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Table of Contents */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Table of Contents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <nav className="grid md:grid-cols-2 gap-2">
                <a href="#content-approval" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1">
                  <ArrowRight className="w-4 h-4" /> 1. Content Approval Checklist
                </a>
                <a href="#media-requirements" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1">
                  <ArrowRight className="w-4 h-4" /> 2. Media Requirements
                </a>
                <a href="#client-portal" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1">
                  <ArrowRight className="w-4 h-4" /> 3. Client Portal Documentation
                </a>
                <a href="#technical-requirements" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1">
                  <ArrowRight className="w-4 h-4" /> 4. Technical Requirements
                </a>
                <a href="#next-steps" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1">
                  <ArrowRight className="w-4 h-4" /> 5. Next Steps
                </a>
              </nav>
            </CardContent>
          </Card>

          {/* Section 1: Content Approval Checklist */}
          <div id="content-approval" className="mb-12 scroll-mt-24">
            <Card>
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <CheckSquare className="w-6 h-6 text-primary" />
                  1. Content Approval Checklist
                </CardTitle>
                <p className="text-muted-foreground">
                  Review and approve all content for each page. Check items as you approve them.
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                <Accordion type="multiple" defaultValue={["homepage", "about"]} className="space-y-4">
                  <AccordionItem value="homepage" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Homepage</AccordionTrigger>
                    <AccordionContent className="space-y-1">
                      <CheckItem id="hero-headline" label='Hero Headline: "Professional Drone Services for Construction & Real Estate"' />
                      <CheckItem id="hero-sub" label='Hero Subheadline: "FAA-certified aerial photography, mapping, and inspection services in Houston, TX"' />
                      <CheckItem id="stats" label="Company Statistics: Projects Completed, Years Experience, etc." />
                      <CheckItem id="service-cards" label="Service Cards (6 services) - Descriptions for each service" />
                      <CheckItem id="testimonials" label="Client Testimonials - Current testimonial quotes" />
                      <CheckItem id="cta" label='CTA Section: "Ready to Elevate Your Project?"' />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="about" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">About Page</AccordionTrigger>
                    <AccordionContent className="space-y-1">
                      <CheckItem id="story" label="Company Story - History and mission statement" />
                      <CheckItem id="team" label="Team Member Bios - Names, titles, descriptions" />
                      <CheckItem id="values" label="Company Values - Core values and principles" />
                      <CheckItem id="certs" label="Certifications/Credentials - FAA Part 107, etc." />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="services" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Service Pages (6 Total)</AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">Aerial Photography & Videography</h4>
                        <CheckItem id="aerial-desc" label="Service Description" />
                        <CheckItem id="aerial-pricing" label="Pricing Information" />
                        <CheckItem id="aerial-equip" label="Equipment List" />
                        <CheckItem id="aerial-cases" label="Sample Use Cases" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">Ground Photography & Videography</h4>
                        <CheckItem id="ground-desc" label="Service Description" />
                        <CheckItem id="ground-pricing" label="Pricing Information" />
                        <CheckItem id="ground-equip" label="Equipment List" />
                        <CheckItem id="ground-cases" label="Sample Use Cases" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">Photogrammetry & 2D/3D Mapping</h4>
                        <CheckItem id="photo-desc" label="Service Description" />
                        <CheckItem id="photo-specs" label="Technical Specifications" />
                        <CheckItem id="photo-deliver" label="Deliverables List" />
                        <CheckItem id="photo-cases" label="Sample Use Cases" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">GIS Services</h4>
                        <CheckItem id="gis-desc" label="Service Description" />
                        <CheckItem id="gis-formats" label="Data Formats Supported" />
                        <CheckItem id="gis-int" label="Integration Options" />
                        <CheckItem id="gis-cases" label="Sample Use Cases" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">Augmented Reality Overlays</h4>
                        <CheckItem id="ar-desc" label="Service Description" />
                        <CheckItem id="ar-tech" label="Technology Used" />
                        <CheckItem id="ar-apps" label="Sample Applications" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-primary">LiDAR & Virtual Tours</h4>
                        <CheckItem id="lidar-desc" label="Service Description" />
                        <CheckItem id="lidar-equip" label="Equipment Specifications" />
                        <CheckItem id="lidar-platform" label="Tour Platform Info" />
                        <CheckItem id="lidar-cases" label="Sample Use Cases" />
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="portfolio" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Portfolio/Projects Page</AccordionTrigger>
                    <AccordionContent className="space-y-1">
                      <CheckItem id="proj-cats" label="Project Categories" />
                      <CheckItem id="proj-desc" label="Project Descriptions" />
                      <CheckItem id="proj-clients" label="Client Names (if public)" />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="careers" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Careers Page</AccordionTrigger>
                    <AccordionContent className="space-y-1">
                      <CheckItem id="careers-culture" label="Company Culture Description" />
                      <CheckItem id="careers-benefits" label="Benefits List" />
                      <CheckItem id="careers-positions" label="Open Positions" />
                      <CheckItem id="careers-process" label="Application Process" />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="contact" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Contact Page</AccordionTrigger>
                    <AccordionContent className="space-y-1">
                      <CheckItem id="contact-address" label="Office Address" />
                      <CheckItem id="contact-phone" label="Phone Number" />
                      <CheckItem id="contact-email" label="Email Address" />
                      <CheckItem id="contact-hours" label="Business Hours" />
                      <CheckItem id="contact-map" label="Service Area Map" />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Section 2: Media Requirements */}
          <div id="media-requirements" className="mb-12 scroll-mt-24 print-break">
            <Card>
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Camera className="w-6 h-6 text-primary" />
                  2. Media Requirements
                </CardTitle>
                <p className="text-muted-foreground">
                  Photos and videos needed for the website
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Summary Table */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Summary</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border border-border px-4 py-2 text-left font-semibold">Category</th>
                          <th className="border border-border px-4 py-2 text-center font-semibold">Photos Needed</th>
                          <th className="border border-border px-4 py-2 text-center font-semibold">Videos Needed</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="border border-border px-4 py-2">Hero/Banner Images</td><td className="border border-border px-4 py-2 text-center">5-8</td><td className="border border-border px-4 py-2 text-center">1-2</td></tr>
                        <tr className="bg-muted/50"><td className="border border-border px-4 py-2">Service-Specific</td><td className="border border-border px-4 py-2 text-center">24-36</td><td className="border border-border px-4 py-2 text-center">6-12</td></tr>
                        <tr><td className="border border-border px-4 py-2">Portfolio/Projects</td><td className="border border-border px-4 py-2 text-center">20-40</td><td className="border border-border px-4 py-2 text-center">5-10</td></tr>
                        <tr className="bg-muted/50"><td className="border border-border px-4 py-2">Team Photos</td><td className="border border-border px-4 py-2 text-center">5-12</td><td className="border border-border px-4 py-2 text-center">0</td></tr>
                        <tr><td className="border border-border px-4 py-2">Equipment/Tech</td><td className="border border-border px-4 py-2 text-center">8-12</td><td className="border border-border px-4 py-2 text-center">0</td></tr>
                        <tr className="bg-muted/50"><td className="border border-border px-4 py-2">Testimonial Headshots</td><td className="border border-border px-4 py-2 text-center">5-10</td><td className="border border-border px-4 py-2 text-center">0</td></tr>
                        <tr className="bg-primary/10 font-semibold"><td className="border border-border px-4 py-2">TOTAL</td><td className="border border-border px-4 py-2 text-center">67-118</td><td className="border border-border px-4 py-2 text-center">12-24</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <Accordion type="multiple" className="space-y-4">
                  <AccordionItem value="homepage-media" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Homepage Photos (8-12)</AccordionTrigger>
                    <AccordionContent>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="bg-muted">
                              <th className="border border-border px-3 py-2 text-left">Tag</th>
                              <th className="border border-border px-3 py-2 text-left">Description</th>
                              <th className="border border-border px-3 py-2 text-center">Qty</th>
                              <th className="border border-border px-3 py-2 text-left">Specs</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td className="border border-border px-3 py-2 font-mono text-xs">hero-main</td><td className="border border-border px-3 py-2">Primary hero banner - dramatic aerial shot</td><td className="border border-border px-3 py-2 text-center">1</td><td className="border border-border px-3 py-2">1920x1080px min</td></tr>
                            <tr className="bg-muted/50"><td className="border border-border px-3 py-2 font-mono text-xs">hero-secondary</td><td className="border border-border px-3 py-2">Secondary hero images for carousel</td><td className="border border-border px-3 py-2 text-center">2-3</td><td className="border border-border px-3 py-2">1920x1080px min</td></tr>
                            <tr><td className="border border-border px-3 py-2 font-mono text-xs">service-preview</td><td className="border border-border px-3 py-2">Representative image for each service card</td><td className="border border-border px-3 py-2 text-center">6</td><td className="border border-border px-3 py-2">800x600px min</td></tr>
                            <tr className="bg-muted/50"><td className="border border-border px-3 py-2 font-mono text-xs">client-logo</td><td className="border border-border px-3 py-2">Client company logos</td><td className="border border-border px-3 py-2 text-center">5-10</td><td className="border border-border px-3 py-2">PNG, 400px wide</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="service-media" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Service Page Photos (24-36 total)</AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <p className="text-muted-foreground">4-6 photos per service page. All photos should be minimum 1200x800px.</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">Aerial Photography</h4>
                          <ul className="text-sm space-y-1">
                            <li>• aerial-construction (2)</li>
                            <li>• aerial-realestate (2)</li>
                            <li>• aerial-landscape (2)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">Ground Photography</h4>
                          <ul className="text-sm space-y-1">
                            <li>• ground-interior (2)</li>
                            <li>• ground-exterior (2)</li>
                            <li>• ground-progress (2)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">Photogrammetry</h4>
                          <ul className="text-sm space-y-1">
                            <li>• ortho-sample (2)</li>
                            <li>• 3d-model (2)</li>
                            <li>• topo-map (2)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">GIS Services</h4>
                          <ul className="text-sm space-y-1">
                            <li>• gis-overlay (2)</li>
                            <li>• gis-analysis (2)</li>
                            <li>• gis-integration (2)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">AR Overlays</h4>
                          <ul className="text-sm space-y-1">
                            <li>• ar-demo (3)</li>
                            <li>• ar-comparison (2)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-semibold mb-2">LiDAR & Virtual Tours</h4>
                          <ul className="text-sm space-y-1">
                            <li>• lidar-scan (2)</li>
                            <li>• virtual-tour (2)</li>
                            <li>• 360-sample (2)</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="file-specs" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">File Delivery Specifications</AccordionTrigger>
                    <AccordionContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-2">Photos</h4>
                          <ul className="text-sm space-y-1 text-muted-foreground">
                            <li>• Format: JPEG or PNG</li>
                            <li>• Color Space: sRGB</li>
                            <li>• Resolution: 72-300 DPI</li>
                            <li>• Naming: [tag]_[project-name]_[number].jpg</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Videos</h4>
                          <ul className="text-sm space-y-1 text-muted-foreground">
                            <li>• Format: MP4 (H.264)</li>
                            <li>• Resolution: 1920x1080 min, 4K preferred</li>
                            <li>• Frame Rate: 24fps or 30fps</li>
                            <li>• Audio: AAC codec, stereo</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Section 3: Client Portal Documentation */}
          <div id="client-portal" className="mb-12 scroll-mt-24 print-break">
            <Card>
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Settings className="w-6 h-6 text-primary" />
                  3. Client Portal Documentation
                </CardTitle>
                <p className="text-muted-foreground">
                  How to add new client projects to the portal
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Overview</h3>
                  <p className="text-muted-foreground text-sm">
                    The Client Portal is a password-protected area where clients can access their project deliverables including aerial photos, videos, orthomosaic maps, LiDAR data, virtual tours, reports, and downloadable files.
                  </p>
                </div>

                <Accordion type="single" collapsible className="space-y-4">
                  <AccordionItem value="project-info" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Project Configuration Template</AccordionTrigger>
                    <AccordionContent>
                      <div className="bg-muted rounded-lg p-4 font-mono text-xs overflow-x-auto">
                        <pre className="whitespace-pre-wrap">{`═══════════════════════════════════════════════════════════════
PROJECT CONFIGURATION FORM
═══════════════════════════════════════════════════════════════

BASIC INFORMATION
─────────────────
Project Slug (URL): _________________ (e.g., "smith-residence-2026")
Project Title: _____________________
Client Name: ______________________
Location: _________________________
Capture Date: _____________________
Password: _________________________ (client will use this to access)
Data Access: ☐ Ongoing  ☐ 90 Days  ☐ Other: _____

PROJECT STATISTICS
─────────────────
Total Area: _____________ acres/sq ft
Flight Hours: ___________
Images Captured: ________
Deliverables (check all that apply):
  ☐ Orthomosaic Map
  ☐ 3D Model
  ☐ Point Cloud
  ☐ Progress Report
  ☐ Measurements
  ☐ Raw Images
  ☐ Video Package
  ☐ Virtual Tour
  ☐ Other: _______________

VIDEO CONTENT
─────────────
Include Video: ☐ Yes  ☐ No
YouTube URL: _______________________
Video Title: _______________________

ORTHOMOSAIC MAP
───────────────
Include Orthomosaic: ☐ Yes  ☐ No
Image File: ________________________ (attach)
Enable Zoom: ☐ Yes  ☐ No

LIDAR DATA
──────────
LiDAR Status: ☐ Available  ☐ Coming Soon  ☐ Not Applicable
LiDAR Files: _______________________ (attach)
3D Viewer URL: _____________________

BEFORE/AFTER COMPARISON
───────────────────────
Include Comparison: ☐ Yes  ☐ No
Before Image: ______________________ (attach)
After Image: _______________________ (attach)
Before Label: ______________________
After Label: _______________________

VIRTUAL TOUR
────────────
Include Tour: ☐ Yes  ☐ No
Tour Provider: ☐ WPVR  ☐ Matterport  ☐ Kuula  ☐ Other: _____
Embed URL: _________________________

PHOTO GALLERY
─────────────
Number of Gallery Images: __________
(Attach images with captions in separate document)

REPORTS
───────
Number of Reports: _________________
For each report, provide:
  - Report Name
  - Type (Progress/Analysis/Measurements/Custom)
  - Date
  - PDF File

DOWNLOADABLE FILES
──────────────────
List all files for client download:
  1. ___________________________ (size: _____)
  2. ___________________________ (size: _____)
  3. ___________________________ (size: _____)

NOTES/INSTRUCTIONS
──────────────────
Special instructions for client:
___________________________________
___________________________________
___________________________________

═══════════════════════════════════════════════════════════════`}</pre>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="future-admin" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Future Enhancement: Admin Panel</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 text-sm">
                        <p className="text-muted-foreground">A self-service admin panel is planned that will allow you to:</p>
                        <ul className="space-y-1">
                          <li>✓ Add/edit/delete client projects without developer assistance</li>
                          <li>✓ Upload images and files directly</li>
                          <li>✓ Manage client passwords</li>
                          <li>✓ View access analytics</li>
                          <li>✓ Generate shareable links</li>
                        </ul>
                        <p className="text-muted-foreground mt-4">
                          <strong>Requirements:</strong> Database setup (Lovable Cloud/Supabase), user authentication, file storage. Estimated development time: 2-3 weeks.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Section 4: Technical Requirements */}
          <div id="technical-requirements" className="mb-12 scroll-mt-24 print-break">
            <Card>
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Settings className="w-6 h-6 text-primary" />
                  4. Technical Requirements & Subscriptions
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Current Setup (No Subscriptions Required)</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">What's Included Now</h4>
                      <ul className="text-sm space-y-1">
                        <li>✅ Responsive website design</li>
                        <li>✅ All public pages</li>
                        <li>✅ Client Portal with password protection</li>
                        <li>✅ Contact form (frontend only)</li>
                        <li>✅ Image galleries and carousels</li>
                        <li>✅ Mobile-friendly design</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
                      <h4 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">Current Limitations</h4>
                      <ul className="text-sm space-y-1">
                        <li>❌ Contact form submissions go nowhere</li>
                        <li>❌ Portal projects must be added manually</li>
                        <li>❌ No file upload capability</li>
                        <li>❌ No analytics tracking</li>
                        <li>❌ No blog/news management</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-4">Cost Summary by Scenario</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="border-2">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Scenario A: Minimal</CardTitle>
                      <p className="text-2xl font-bold text-primary">$0/mo</p>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Static site with manual updates</p>
                      <p className="mt-2 text-amber-600 dark:text-amber-400">No contact form backend, manual portal updates</p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-primary">
                    <CardHeader className="pb-2">
                      <div className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded w-fit mb-2">RECOMMENDED</div>
                      <CardTitle className="text-lg">Scenario B: Basic Backend</CardTitle>
                      <p className="text-2xl font-bold text-primary">$10-45/mo</p>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul>
                        <li>• Lovable Cloud: ~$10-30/mo</li>
                        <li>• Email Service: ~$0-15/mo</li>
                      </ul>
                      <p className="mt-2 text-green-600 dark:text-green-400">Working forms + admin capabilities</p>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Scenario C: Full-Featured</CardTitle>
                      <p className="text-2xl font-bold text-primary">$75-200/mo</p>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul>
                        <li>• Lovable Cloud: ~$20-50/mo</li>
                        <li>• Email: ~$15-20/mo</li>
                        <li>• Virtual Tours: ~$20-50/mo</li>
                        <li>• File Storage: ~$20-50/mo</li>
                        <li>• Analytics: ~$0-32/mo</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section 5: Next Steps */}
          <div id="next-steps" className="mb-12 scroll-mt-24 print-break">
            <Card>
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <HelpCircle className="w-6 h-6 text-primary" />
                  5. Next Steps
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
                      Week 1: Content Approval
                    </h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>☐ Review all page content in Section 1</li>
                      <li>☐ Provide feedback/corrections</li>
                      <li>☐ Approve final content</li>
                    </ul>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
                      Week 2: Media Collection
                    </h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>☐ Gather photos per requirements</li>
                      <li>☐ Name files using tagging convention</li>
                      <li>☐ Deliver via Google Drive/Dropbox</li>
                    </ul>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
                      Week 3: Technical Decisions
                    </h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>☐ Decide on backend tier (A/B/C)</li>
                      <li>☐ Choose virtual tour platform</li>
                      <li>☐ Confirm domain name</li>
                    </ul>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">4</span>
                      Week 4: Final Review
                    </h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>☐ Review staging site with real content</li>
                      <li>☐ Test client portal functionality</li>
                      <li>☐ Provide final approval for launch</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-3">Questions to Answer</h4>
                  <ol className="text-sm space-y-2 text-muted-foreground list-decimal list-inside">
                    <li>Do you want the contact form to work immediately, or add later?</li>
                    <li>Do you want a self-service admin panel for managing client portals?</li>
                    <li>Which platform do you currently use for 360° tours?</li>
                    <li>What's the typical size of deliverables you send to clients?</li>
                    <li>Do you want automatic email notifications for new projects?</li>
                    <li>Do you want to track client portal access analytics?</li>
                    <li>Do you want a blog or news section in the future?</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="text-center text-muted-foreground text-sm">
            <p>Document Version: 1.0 • Last Updated: February 8, 2026</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientDocumentation;
