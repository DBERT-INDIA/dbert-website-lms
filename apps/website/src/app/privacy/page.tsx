import React from 'react';
import HandNote from '@/components/ui/HandNote';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/privacy');

export default function PrivacyPage() {
  return (
    <div className="container pad-block">
      <div className="measure-lg">
        <div className="mb-lg">
          <div className="doclabel">
            § 01 — STATUTORY COMPLIANCE <span className="rev">rev: 2026.2</span>
          </div>
          <div className="stack-h justify-start align-baseline gap-3 flex-wrap mb-2">
            <h1 className="mb-0">Privacy Policy</h1>
            <HandNote tone="blue">
              statutory MSME framework ✍
            </HandNote>
          </div>
          <p className="page-intro">
            How Digital Blinc Education Research And Technology (DBERT) protects, isolates, and secures developer, student, and startup partner data.
          </p>
        </div>
        
        <div className="stack gap-6">
          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 01 — SCOPE &amp; IDENTITY</span>
            <h2 className="card-title my-2">Registered Entity Overview</h2>
            <p className="body-copy">
              At DBERT (Digital Blinc Education Research And Technology, active MSME entity <code>UDYAM-UP-29-0109046</code>; any older cached reference to <code>UDYAM-UP-28-0105315</code> is retired and superseded), headquartered in Delhi NCR (Noida, UP 201301 / Ghaziabad NCR) as a 100% remote digital studio, we prioritize data privacy and operational security across our website (<code>dbert.in</code>), learning platforms (<code>lms.dbert.in</code>), and verification registries.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 02 — DATA INGESTION</span>
            <h2 className="card-title my-2">1. Information We Collect</h2>
            <p className="body-copy">
              We gather information strictly necessary to coordinate startup incubation tracks and engineering programs. This includes startup registration details (names, descriptions, stack outlines), learner applications (emails, names, GitHub repositories, and contact parameters), and details submitted via research collaboration forms.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 03 — COOKIES &amp; THIRD-PARTY ADVERTISING</span>
            <h2 className="card-title my-2">2. Cookies, Google AdSense &amp; Analytics Disclosure</h2>
            <p className="body-copy mb-3">
              We and our trusted third-party partners (such as Google AdSense, Google Analytics 4) use cookies, web beacons, and similar tracking technologies to analyze site traffic, personalize content, and serve relevant advertisements based on prior visits to this website or other sites on the Internet.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <strong>Google AdSense &amp; DoubleClick Cookie:</strong> Google, as a third-party vendor, uses cookies to serve ads on <code>dbert.in</code>. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to our site and/or other sites on the Internet.
              </li>
              <li>
                <strong>User Opt-Out:</strong> Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-accent underline">Google Ads Settings</a>. Alternatively, you may opt out of third-party vendor cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-accent underline">aboutads.info</a>.
              </li>
              <li>
                <strong>Log Files &amp; Telemetry:</strong> Like most standard website servers, we utilize log files and anonymized telemetry (browser type, referring/exit pages, platform type, date/time stamp, and analytical click counts) to administer the portal and monitor platform health.
              </li>
            </ul>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 04 — USE OF INFORMATION</span>
            <h2 className="card-title my-2">3. How We Use Information</h2>
            <p className="body-copy">
              Your data is utilized solely to deliver services, evaluate startup registrations, coordinate mentor feedback, verify credentials, and process transaction milestones. We do not exchange, rent, or distribute candidate files or startup codebases to external commercial networks without explicit consent.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 05 — SECURITY &amp; ISOLATION</span>
            <h2 className="card-title my-2">4. Data Sovereignty and Security</h2>
            <p className="body-copy">
              We implement industry-standard encryption controls. Custom model weights, embeddings, or database queries run in private cloud virtual networks (VPCs) with zero-trust network boundaries, maintaining strict data isolation.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 06 — DPDP ACT 2023 RIGHTS, RETENTION &amp; PROCESSORS</span>
            <h2 className="card-title my-2">5. Your Rights, Retention &amp; Third-Party Processors</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-secondary)]">
              <li><strong>Statutory Framework:</strong> Processed in accordance with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023, and applicable IT Rules.</li>
              <li><strong>Data Principal Rights:</strong> You may request <strong>access</strong>, <strong>correction</strong>, <strong>erasure</strong>, or <strong>withdrawal of consent</strong> at any time by emailing <a href="mailto:support@dbert.in" className="text-accent underline">support@dbert.in</a> or filing a ticket at <a href="/grievance" className="text-accent underline">dbert.in/grievance</a>. Note: publicly anchored certificate UUIDs may retain minimal verification metadata (name, credential ID, domain, issue date) unless erasure is legally mandated.</li>
              <li><strong>Retention Periods:</strong> Unselected inquiry/contact forms are retained for up to 24 months; active candidate/fellowship, tax, and payment reconciliation records are retained as required by Indian accounting and audit laws (up to 7 years); transient traffic telemetry buffers are rotated periodically.</li>
              <li><strong>Third-Party Processors:</strong> Infrastructure hosting (AWS EC2), email delivery (cPanel / <code>mailer.dbert.in</code>), optional payment gateways (Razorpay, UPI banks), analytics (Google Analytics 4), and contextual ads (Google AdSense on permitted blog/guide pages only).</li>
              <li><strong>Minors:</strong> Our cohorts and recruitment portals are intended for adults (18+) or college learners applying with verifiable parental/institutional consent where required by law.</li>
            </ul>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 07 — GRIEVANCE OFFICER &amp; UPDATES</span>
            <h2 className="card-title my-2">6. Grievance Redressal &amp; Policy Changes</h2>
            <p className="body-copy">
              <strong>Data Protection &amp; Grievance Officer:</strong> Abhinav Sharma · <a href="mailto:support@dbert.in" className="text-accent underline">support@dbert.in</a> · +91 89580 06294 · Delhi NCR (Noida, UP 201301 — 100% Remote Studio).<br />
              Acknowledgement SLA: <strong>48 hours</strong> · Reasoned Resolution SLA: <strong>7 business days</strong> via <a href="/grievance" className="text-accent underline">dbert.in/grievance</a>.
            </p>
            <p className="body-copy mt-2">
              We periodically update this policy to align with statutory guidelines. Material updates are posted directly on this page with the active revision label (<code>rev: 2026.3</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
