import Layout from '@/components/Layout';

const TermsOfService = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Terms of Service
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
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using Peak Valley Aerials' services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Description of Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Peak Valley Aerials provides professional drone photography, aerial videography, photogrammetry, GIS mapping, and related data capture services for commercial, construction, real estate, and engineering applications. Our services include but are not limited to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                  <li>Aerial photography and videography</li>
                  <li>Ground-level photography and videography</li>
                  <li>Photogrammetry and 2D/3D mapping</li>
                  <li>GIS data services and analysis</li>
                  <li>Augmented reality overlays</li>
                  <li>360° imagery and virtual tours</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. FAA Compliance & Regulations</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All drone operations conducted by Peak Valley Aerials are performed in compliance with Federal Aviation Administration (FAA) regulations, including Part 107 certification requirements. We maintain all necessary certifications, waivers, and authorizations required for commercial drone operations. Clients acknowledge that flight operations may be subject to weather conditions, airspace restrictions, and regulatory requirements.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Client Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Clients agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Provide accurate site information and access permissions</li>
                  <li>Obtain necessary property owner or site access authorizations</li>
                  <li>Notify us of any known hazards or restrictions at the project site</li>
                  <li>Ensure the safety of personnel on-site during flight operations</li>
                  <li>Provide timely feedback and approvals as required</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Privacy & Third-Party Notification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Drone operations may incidentally capture imagery of individuals, vehicles, or property not directly related to the contracted scope of work. Client is responsible for notifying any tenants, occupants, or third parties on-site of the scheduled flight. Peak Valley Aerials is not responsible for privacy claims arising from the capture of incidental third-party property or individuals during the execution of the agreed-upon scope. If you require additional privacy measures (e.g., blurring of faces or license plates), please discuss this with us prior to the scheduled flight.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Safety & Right of Refusal</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Remote Pilot in Command (RPIC) retains final authority to modify, delay, or cancel ("scrub") any flight operation for safety reasons. This includes but is not limited to adverse weather conditions, unsafe site conditions, equipment malfunctions, or proximity to people or structures that would compromise safe operations. A decision by the RPIC to scrub a flight for safety does not constitute a breach of contract, and no penalties or liability shall arise from such a decision. Flights scrubbed for safety will be rescheduled at no additional cost to the client.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Pricing and Payment</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Project pricing will be provided in a written quote or proposal. Payment terms are as follows:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>A deposit may be required to secure project scheduling</li>
                  <li>Final payment is due upon delivery of completed deliverables</li>
                  <li>Late payments may incur additional fees</li>
                  <li>Prices are subject to change based on project scope modifications</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Cancellation and Rescheduling</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Cancellations made less than 48 hours before a scheduled flight may be subject to a cancellation fee. Weather-related postponements will be rescheduled at no additional cost. Peak Valley Aerials reserves the right to cancel or reschedule flights due to unsafe weather conditions, equipment issues, or regulatory restrictions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Intellectual Property & Deliverables</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Upon full payment, clients receive a license to use delivered imagery and data for their specified business purposes. Unless otherwise agreed in writing:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Peak Valley Aerials retains copyright ownership of all captured imagery and data</li>
                  <li>Clients may use deliverables for internal business purposes and marketing</li>
                  <li>Resale or redistribution of raw data is prohibited without written consent</li>
                  <li>Peak Valley Aerials may use project imagery for portfolio and marketing purposes unless otherwise agreed</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Artistic Discretion & Acceptance</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Final deliverables are subject to the professional and artistic discretion of Peak Valley Aerials. Deliverables will be produced to industry-standard quality and in accordance with the agreed-upon project scope. Peak Valley Aerials will correct or re-shoot any deliverables that contain demonstrable technical errors (e.g., focus issues, exposure failures, missing coverage areas) at no additional cost. However, additional edits, re-shoots, or revisions requested due to subjective aesthetic preferences—such as preferred angles, color grading style, or framing choices—that fall outside the original scope may incur additional fees as quoted at the time of request.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Project data and deliverables are retained for 90 days following delivery. After this period, data may be archived or deleted. Extended storage options are available upon request. Clients are responsible for downloading and backing up their deliverables within the retention period.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Peak Valley Aerials maintains comprehensive liability insurance coverage. However, our liability is limited to the total amount paid for the specific project in question. We are not liable for indirect, incidental, special, or consequential damages arising from the use of our services or deliverables. Clients acknowledge that aerial photography and mapping data is provided for informational purposes and should not be solely relied upon for critical engineering or safety decisions without independent verification.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">13. Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Clients agree to indemnify and hold harmless Peak Valley Aerials, its officers, employees, and agents from any claims, damages, losses, or expenses arising from the client's use of our services or breach of these terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">14. Confidentiality</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain strict confidentiality regarding client projects and sensitive site information. Non-disclosure agreements are available upon request for projects requiring additional confidentiality protections.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">15. Force Majeure</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Neither party shall be liable for delays or failures in performance resulting from circumstances beyond their reasonable control. Force majeure events include but are not limited to: natural disasters, government actions, sudden airspace restrictions (including Temporary Flight Restrictions or "TFRs"), LAANC system outages or failures, regulatory shifts affecting UAS operations, acts of war or terrorism, pandemics, and equipment failures caused by external factors. In the event of a force majeure occurrence, the affected party shall notify the other party promptly and performance obligations shall be suspended for the duration of the event.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">16. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions. Any disputes arising from these terms shall be resolved in the courts of Harris County, Texas.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">17. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Peak Valley Aerials reserves the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to our website. Continued use of our services constitutes acceptance of the modified terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">18. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions regarding these Terms of Service, please contact us at:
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

export default TermsOfService;
