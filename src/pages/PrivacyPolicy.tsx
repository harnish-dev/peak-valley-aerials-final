import Layout from '@/components/Layout';

const PrivacyPolicy = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: March 5, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Peak Valley Aerials ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our drone photography, aerial data, and geospatial services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may collect information about you in a variety of ways, including:
                </p>
                <h3 className="text-xl font-semibold text-foreground mb-2">Personal Data</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
                  <li>Name, email address, and phone number</li>
                  <li>Company name and job title</li>
                  <li>Billing and shipping addresses</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                  <li>Project location and site information</li>
                </ul>
                <h3 className="text-xl font-semibold text-foreground mb-2">Geospatial & Drone-Captured Data</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
                  <li>GPS coordinates, flight paths, and geolocation metadata embedded in captured imagery</li>
                  <li>Aerial photographs, video, orthomosaics, point clouds, and 3D models of client project sites</li>
                  <li>Data processed through third-party platforms (e.g., photogrammetry, GIS, or cloud mapping services) as required by the project scope</li>
                </ul>
                <h3 className="text-xl font-semibold text-foreground mb-2">Incidental Imagery</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  During drone operations, our cameras may incidentally capture images or video of bystanders, vehicles, neighboring properties, or other elements not part of the contracted scope. We do not intentionally collect personal data from incidental subjects. Where feasible and upon request, we will blur or redact identifiable incidental imagery in final deliverables.
                </p>
                <h3 className="text-xl font-semibold text-foreground mb-2">Automatically Collected Data</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send promotional communications (with your consent)</li>
                  <li>Monitor and analyze usage patterns and trends</li>
                  <li>Protect against fraudulent or unauthorized activity</li>
                  <li>Comply with legal obligations</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  We do <strong>not</strong> use client project data, geospatial imagery, or deliverables to train artificial intelligence or machine learning models without explicit written consent.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Sharing Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may share your information in the following situations:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li><strong>Service Providers:</strong> With third parties who perform services on our behalf (e.g., payment processing, data hosting, cloud-based photogrammetry or GIS platforms)</li>
                  <li><strong>Legal Requirements:</strong> If required by law or in response to valid legal requests</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  <li><strong>With Your Consent:</strong> When you have given us explicit permission</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  We have not sold or shared personal information for cross-context behavioral advertising in the preceding 12 months.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain personal information and project data only as long as necessary to fulfill the purposes for which it was collected, provide our services, comply with legal and tax obligations, or resolve disputes. Specifically:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                  <li><strong>Project deliverables:</strong> Retained for 90 days following delivery; after this period, data may be archived or deleted. Extended storage is available upon request.</li>
                  <li><strong>Account and contact information:</strong> Retained for the duration of our business relationship and for a reasonable period thereafter for follow-up communications, unless you request deletion.</li>
                  <li><strong>Financial records:</strong> Retained as required by applicable tax and accounting regulations.</li>
                  <li><strong>Website analytics data:</strong> Retained in anonymized or aggregated form and periodically purged.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location, you may have certain rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Access and receive a copy of your data</li>
                  <li>Rectify inaccurate or incomplete data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to or restrict processing of your data</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-2">California Residents (CCPA/CPRA)</h3>
                <p className="text-muted-foreground leading-relaxed">
                  If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA). You have the right to: (1) know what categories of personal information we have collected and the purposes for which it is used; (2) request deletion of your personal information; (3) opt out of the sale or sharing of your personal information (we do not sell personal information); and (4) not be discriminated against for exercising your privacy rights. To exercise these rights, please contact us using the information provided below.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Cookies and Tracking</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie preferences through your browser settings. For more information, please refer to our Cookie Policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Third-Party Links</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our services are not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected information from a child under 13, please contact us immediately and we will take steps to delete such information promptly, in accordance with the Children's Online Privacy Protection Act (COPPA).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. Your continued use of our services after any changes constitutes acceptance of the updated policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, our privacy practices, or wish to exercise your data rights, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-muted/30 rounded-xl">
                  <p className="text-foreground font-semibold">Peak Valley Aerials</p>
                  <p className="text-muted-foreground">Houston, TX</p>
                  <p className="text-muted-foreground">Email: info@peakvalleyaerials.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
