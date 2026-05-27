"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"

export function TosAndGdprModal({ open, onOpenChange }: {
    open: boolean,
    onOpenChange: (open: boolean) => void
}) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          onInteractOutside={e => e.preventDefault()}
          style={{ width: "90vw", maxWidth: "500px" }}
        >
          <DialogHeader className="pt-5">
            <DialogTitle className="font-bold text-center">
              Privacy Policy, GDPR & Terms of Service Information for Accessify
            </DialogTitle>
          </DialogHeader>
          <div className="max-h-180 space-y-6 overflow-y-auto text-sm">
            {/* Privacy Policy Section */}
            <section>
              <p className="mb-4 text-xs text-ui-grey-text">
                Last updated: May 15, 2026
              </p>

              <p className="mb-4">
                This Privacy Policy explains how Accessify collects, uses, and
                protects your personal data. It also explains your rights under
                the EU General Data Protection Regulation (GDPR). By using
                Accessify, you agree to this Privacy Policy.
              </p>

              <h3 className="mb-2 font-bold">1. Who we are</h3>
              <p className="mb-4">
                Accessify is a website accessibility scanning tool that helps
                website owners identify and fix accessibility issues based on
                standards such as WCAG and the European Accessibility Act (EAA).
                We act as the data controller for personal data collected
                through our platform. If you have any questions, you can contact
                us at:{" "}
                <span className="font-semibold">
                  elvira.mariesdotter@chasacademy.se
                </span>
              </p>

              <h3 className="mb-2 font-bold">2. What data we collect</h3>
              <p className="mb-2">
                We only collect data that is necessary to provide and improve
                our service.
              </p>

              <div className="mb-4">
                <p className="mb-1 font-semibold">a) Information you provide</p>
                <ul className="ml-2 list-inside list-disc space-y-1">
                  <li>Email address (if you create an account)</li>
                  <li>Name or organization (if provided)</li>
                  <li>
                    Login credentials (never stored in its raw form, always
                    hashed)
                  </li>
                  <li>Websites you submit for scanning (URLs)</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="mb-1 font-semibold">
                  b) Data generated through use
                </p>
                <ul className="ml-2 list-inside list-disc space-y-1">
                  <li>Scan results and accessibility reports</li>
                  <li>Scan history and activity in your account</li>
                  <li>Browser type and device information</li>
                  <li>Error logs (to improve system stability)</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="mb-1 font-semibold">c) Technical data</p>
                <ul className="ml-2 list-inside list-disc space-y-1">
                  <li>Cookies and similar technologies (see section 7)</li>
                </ul>
              </div>

              <h3 className="mb-2 font-bold">
                3. Why we collect data (purpose)
              </h3>
              <p className="mb-2">We use your data to:</p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Provide accessibility scanning services</li>
                <li>Generate and store accessibility reports</li>
                <li>Allow you to manage your account and scan history</li>
                <li>Improve our platform and fix technical issues</li>
                <li>Prevent misuse, abuse, or security threats</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p className="font-semibold">
                We do not sell your personal data, and never will. (see section
                8)
              </p>

              {/* Continue with remaining sections... */}
              <h3 className="mt-6 mb-2 font-bold">
                4. Legal basis for processing (GDPR)
              </h3>
              <p className="mb-2">Under GDPR, we process your data based on:</p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>
                  <span className="font-semibold">Contract</span> – to provide
                  the service you requested (e.g. running scans)
                </li>
                <li>
                  <span className="font-semibold">Legitimate interest</span> –
                  to improve and secure our platform
                </li>
                <li>
                  <span className="font-semibold">Legal obligation</span> – when
                  required by law
                </li>
                <li>
                  <span className="font-semibold">Consent</span> – for optional
                  features like cookies or marketing (if used)
                </li>
              </ul>

              <h3 className="mt-6 mb-2 font-bold">5. Website data you scan</h3>
              <p className="mb-4">
                When you submit a website URL to Accessify:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>
                  We temporarily process the website content by crawling the
                  provided URL and sub-URLs to generate an accessibility report
                </li>
                <li>We do not claim ownership of the website content</li>
                <li>
                  We do not use scanned websites for advertising or unrelated
                  purposes
                </li>
                <li>
                  You are responsible for ensuring you have permission to scan
                  any website you submit.
                </li>
              </ul>

              <h3 className="mt-6 mb-2 font-bold">6. How long we keep data</h3>
              <p className="mb-2">
                We keep your data only as long as necessary:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>
                  <span className="font-semibold">Account data:</span> stored
                  while your account is still registered
                </li>
                <li>
                  <span className="font-semibold">Scan data:</span> stored until
                  you delete it or your account is removed
                </li>
                <li>
                  <span className="font-semibold">Technical logs:</span> stored
                  for a limited time for security and debugging
                </li>
              </ul>
              <p>You can request deletion of your data at any time.</p>

              <h3 className="mt-6 mb-2 font-bold">7. Cookies</h3>
              <p className="mb-2">Accessify may use cookies to:</p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Keep you logged in</li>
                <li>Remember your preferences</li>
                <li>Understand how the platform is used</li>
              </ul>
              <p>
                You can control or disable cookies in your browser settings.
              </p>

              <h3 className="mt-6 mb-2 font-bold">8. Data sharing</h3>
              <p className="mb-2">
                <span className="font-semibold">
                  We will never sell your data.
                </span>{" "}
                We may share limited data only with:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Cloud hosting providers (to run the service)</li>
                <li>Analytics or monitoring tools (to improve performance)</li>
                <li>Legal authorities, if required by law</li>
              </ul>
              <p>
                All third-party providers are required to protect your data in
                line with GDPR.
              </p>

              <h3 className="mt-6 mb-2 font-bold">9. Your rights under GDPR</h3>
              <p className="mb-2">
                If you are in the EU/EEA, you have the right to:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion (&quot;right to be forgotten&quot;)</li>
                <li>Restrict or object to processing</li>
                <li>Request data portability</li>
                <li>Withdraw consent (if applicable)</li>
              </ul>
              <p>
                To exercise your rights, contact us at:{" "}
                <span className="font-semibold">
                  elvira.mariesdotter@chasacademy.se
                </span>
              </p>

              <h3 className="mt-6 mb-2 font-bold">10. Data security</h3>
              <p className="mb-4">
                We take data security seriously and use appropriate technical
                and organizational measures to protect your information.
                However, no system is 100% secure, and we cannot guarantee
                absolute security.
              </p>

              <h3 className="mt-6 mb-2 font-bold">
                11. Changes to this policy
              </h3>
              <p className="mb-4">
                We may update this Privacy Policy from time to time. If changes
                are significant, we will notify users on the platform or via
                email.
              </p>

              <h3 className="mt-6 mb-2 font-bold">12. Contact</h3>
              <p className="mb-4">
                If you have questions about this Privacy Policy or your data
                rights, contact:
              </p>
              <p>
                Email:{" "}
                <span className="font-semibold">
                  elvira.mariesdotter@chasacademy.se
                </span>
              </p>
            </section>

            {/* Terms of Service Section */}
            <section className="mt-8">
              <h2 className="mb-4 text-lg font-bold">Terms of Service</h2>
              <p className="mb-4 text-xs text-ui-grey-text">
                Last updated: May 14, 2026
              </p>

              <p className="mb-4">
                Welcome to Accessify. By accessing or using our website and
                services, you agree to these Terms of Service
                (&quot;Terms&quot;). Please read them carefully.
              </p>

              <h3 className="mb-2 font-bold">1. About Accessify</h3>
              <p className="mb-4">
                Accessify is a website accessibility scanning platform designed
                to help website owners identify accessibility issues and improve
                compliance with accessibility standards such as WCAG (Web
                Content Accessibility Guidelines) and the European Accessibility
                Act (EAA). Our service is intended to help users better
                understand accessibility problems on their websites and provide
                guidance for improvements.
              </p>

              <h3 className="mb-2 font-bold">2. Acceptance of Terms</h3>
              <p className="mb-4">
                By using Accessify, creating an account, or scanning a website
                through our platform, you agree to these Terms and our Privacy
                Policy. If you do not agree to these Terms, you may not use our
                services.
              </p>

              <h3 className="mb-2 font-bold">3. Eligibility</h3>
              <p className="mb-4">
                You must be at least 18 years old or have permission from a
                parent or legal guardian to use Accessify. You agree to use the
                service only for lawful purposes and in accordance with these
                Terms.
              </p>

              <h3 className="mb-2 font-bold">4. Use of the Service</h3>
              <p className="mb-2">You may use Accessify to:</p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Scan websites for accessibility issues</li>
                <li>Review accessibility reports</li>
                <li>Track improvements over time</li>
                <li>Learn about accessibility standards and recommendations</li>
              </ul>
              <p className="mb-2">You agree not to:</p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Use the service for illegal or harmful purposes</li>
                <li>Attempt to interfere with or disrupt the platform</li>
                <li>Upload malicious code or automated attacks</li>
                <li>
                  Attempt to gain unauthorized access to systems or accounts
                </li>
                <li>
                  Misuse scanning features in a way that could harm third-party
                  websites or servers
                </li>
              </ul>
              <p>
                We reserve the right to suspend or terminate accounts that
                violate these Terms.
              </p>

              {/* Continue with remaining sections... */}
              <h3 className="mt-6 mb-2 font-bold">
                5. Accessibility Reports and Recommendations
              </h3>
              <p className="mb-2">
                Accessify provides automated accessibility analysis and
                recommendations based on industry standards and automated
                testing tools. While we aim to provide accurate and helpful
                results:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>
                  We do not guarantee that reports are complete, error-free, or
                  legally sufficient
                </li>
                <li>
                  Automated scans may not identify all accessibility issues
                </li>
                <li>
                  Using Accessify does not guarantee full legal compliance with
                  WCAG, EAA, ADA, or other laws
                </li>
                <li>
                  Users remain responsible for ensuring their websites comply
                  with applicable laws and accessibility requirements.
                </li>
              </ul>

              <h3 className="mt-6 mb-2 font-bold">6. Scans and Accounts</h3>
              <p className="mb-2">
                Creating an account may provide additional features such as:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Saving scan history</li>
                <li>Monitoring accessibility over time</li>
                <li>Managing multiple websites</li>
              </ul>
              <p>
                You are responsible for maintaining the security of your account
                credentials.
              </p>

              <h3 className="mt-6 mb-2 font-bold">7. Intellectual Property</h3>
              <p className="mb-4">
                All content, branding, software, design, logos, and materials
                provided through Accessify are owned by Accessify or its
                licensors and are protected by intellectual property laws. You
                may not copy, modify, distribute, reverse engineer, or resell
                any part of the service without written permission.
              </p>

              <h3 className="mt-6 mb-2 font-bold">
                8. User Content and Website Data
              </h3>
              <p className="mb-2">
                By submitting a website URL for scanning, you confirm that:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>
                  You own the website, manage it, or have permission to analyze
                  it
                </li>
                <li>
                  You have the right to submit the website to our platform
                </li>
                <li>We do not claim ownership of your website content.</li>
              </ul>
              <p>
                We may temporarily process website data necessary to generate
                accessibility reports and improve our services.
              </p>

              <h3 className="mt-6 mb-2 font-bold">9. Privacy</h3>
              <p className="mb-4">
                Your use of Accessify is also governed by our Privacy Policy,
                which explains how we collect, use, and protect your data.
              </p>

              <h3 className="mt-6 mb-2 font-bold">10. Service Availability</h3>
              <p className="mb-2">
                We strive to keep Accessify available and functioning reliably,
                but we do not guarantee uninterrupted or error-free operation.
                We may:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Modify features</li>
                <li>Update the platform</li>
                <li>Temporarily suspend services for maintenance</li>
                <li>Discontinue parts of the service without prior notice.</li>
              </ul>

              <h3 className="mt-6 mb-2 font-bold">
                11. Limitation of Liability
              </h3>
              <p className="mb-2">
                To the fullest extent permitted by law, Accessify and its team
                shall not be liable for:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Indirect or consequential damages</li>
                <li>Loss of business or revenue</li>
                <li>Accessibility-related legal claims</li>
                <li>Errors or omissions in reports</li>
                <li>Website downtime or data loss</li>
              </ul>
              <p>Use of the service is at your own risk.</p>

              <h3 className="mt-6 mb-2 font-bold">12. Indemnification</h3>
              <p className="mb-2">
                You agree to indemnify and hold harmless Accessify from claims,
                damages, liabilities, and expenses arising from:
              </p>
              <ul className="mb-4 ml-2 list-inside list-disc space-y-1">
                <li>Your misuse of the service</li>
                <li>Violation of these Terms</li>
                <li>Unauthorized or unlawful use of scanned websites</li>
              </ul>

              <h3 className="mt-6 mb-2 font-bold">
                13. Changes to These Terms
              </h3>
              <p className="mb-4">
                We may update these Terms from time to time. If significant
                changes are made, we will update the &quot;Last updated&quot;
                date and may provide additional notice on the platform.
                Continued use of Accessify after changes means you accept the
                updated Terms.
              </p>

              <h3 className="mt-6 mb-2 font-bold">14. Governing Law</h3>
              <p>
                These Terms shall be governed by and interpreted in accordance
                with the laws of Sweden, without regard to conflict of law
                principles.
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    )
}