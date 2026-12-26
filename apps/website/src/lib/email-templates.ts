/**
 * Editable DBERT Website (`dbert.in`) Email Templates Registry.
 *
 * Edit subject lines, copy, and HTML layout here without touching transport
 * or outbox queuing logic in `src/lib/email.ts`.
 */

export type CohortDecisionType = 'approved' | 'approved_certified' | 'rejected';

export interface RenderedWebsiteEmail {
  subject: string;
  html: string;
  text: string;
  campaign: string;
  preferredAccount:
    | 'admissions@dbert.in'
    | 'support@dbert.in'
    | 'abhinav.sharma@dbert.in'
    | 'contactus@dbert.in';
  replyTo: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const AI_DISCLOSURE_TEXT = 'This is an AI-generated response. AI can make mistakes.';
const AI_DISCLOSURE_HTML = `<p style="font-size:8px;color:#9ca3af;margin:14px 0 0;text-align:center;line-height:1.4;">${AI_DISCLOSURE_TEXT}</p>`;

function withAiTextFooter(text: string): string {
  return `${text}\n\nDigital Blinc Education Research And Technology (DBERT) | MSME UDYAM-UP-29-0109046 | Noida, UP 201301 (100% Remote)\nGrievance desk: https://dbert.in/grievance\n${AI_DISCLOSURE_TEXT}`;
}

function wrapWebsiteShell(eyebrow: string, heading: string, bodyHtml: string, ctaLabel?: string, ctaUrl?: string): string {
  const cta = ctaLabel && ctaUrl
    ? `<div style="margin: 26px 0 8px; text-align: center;">
         <a href="${ctaUrl}" style="display: inline-block; padding: 12px 26px; background: #18181b; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; border-radius: 8px;">${escapeHtml(ctaLabel)} &rarr;</a>
       </div>`
    : '';

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b; line-height: 1.6; background: #ffffff; border: 1px solid #e4e4e7; border-radius: 10px;">
      <div style="border-bottom: 2px solid #18181b; padding-bottom: 12px; margin-bottom: 22px;">
        <span style="font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #71717a; font-weight: 600;">${escapeHtml(eyebrow)}</span>
        <h1 style="font-size: 21px; margin: 6px 0 0; color: #18181b;">${escapeHtml(heading)}</h1>
      </div>
      ${bodyHtml}
      ${cta}
      <p style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #e4e4e7; font-size: 12px; color: #71717a;">
        Digital Blinc Education Research And Technology (DBERT) &middot; MSME <code>UDYAM-UP-29-0109046</code> &middot; Delhi NCR (Noida, UP 201301) &middot; <a href="https://dbert.in" style="color: #18181b;">dbert.in</a><br/>
        Need help? Reply to this email, WhatsApp Admissions at +91 81929 11360, or visit our <a href="https://dbert.in/grievance" style="color: #18181b;">Grievance Desk</a>.
      </p>
      ${AI_DISCLOSURE_HTML}
    </div>
  `;
}

export function buildCohortDecisionTemplate(params: {
  applicantName: string;
  decision: CohortDecisionType;
  domain: string;
  adminNotes?: string;
  cohortName?: string;
}): RenderedWebsiteEmail {
  const cohortName = params.cohortName || 'Aivara Technologies Hiring Cohort';
  const name = params.applicantName;
  const domain = params.domain;
  const safeName = escapeHtml(name);
  const safeCohort = escapeHtml(cohortName);
  const safeDomain = escapeHtml(domain);
  const notes = params.adminNotes
    ? `<p style="margin-top: 16px; padding: 12px; background: #f4f4f5; border-left: 4px solid #18181b; font-style: italic;"><strong>Reviewer Note:</strong> "${escapeHtml(params.adminNotes)}"</p>`
    : '';
  const notesText = params.adminNotes ? `\nReviewer Note: "${params.adminNotes}"\n` : '';

  switch (params.decision) {
    case 'approved':
      return {
        subject: `Selection Offer: ${cohortName} — ${domain}`,
        html: wrapWebsiteShell(
          'Aivara Technologies × DBERT Labs',
          'Application Approved',
          `
            <p>Dear <strong>${safeName}</strong>,</p>
            <p>We are delighted to inform you that your application for the <strong>${safeCohort}</strong> in the <strong>${safeDomain}</strong> track has been <strong>Approved</strong>.</p>
            <p>Our technical review team evaluated your academics, project history, and profile. You have been selected to join our active engineering squads starting with the upcoming cohort cycle.</p>
            ${notes}
            <div style="background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 6px; padding: 16px; margin: 20px 0;">
              <h3 style="margin-top: 0; font-size: 15px;">Next Steps:</h3>
              <ul style="padding-left: 20px; margin-bottom: 0;">
                <li>Join the Cohort communication channels (invitation sent separately).</li>
                <li>Complete your squad technical onboarding questionnaire within 48 hours.</li>
                <li>Attend the technical orientation and repository setup session.</li>
              </ul>
            </div>
            <p>Congratulations on your selection. We look forward to building high-impact systems together.</p>
          `,
          'Open DBERT Portal',
          'https://lms.dbert.in/portal'
        ),
        text: withAiTextFooter(`Dear ${name},\n\nYour application for the ${cohortName} in ${domain} has been Approved.${notesText}\n\nNext Steps:\n1. Join the cohort communication channels.\n2. Complete onboarding within 48 hours.\n3. Attend orientation.\n\nWarm regards,\nAivara Technologies & DBERT Team`),
        campaign: 'cohort_decision',
        preferredAccount: 'admissions@dbert.in',
        replyTo: 'admissions@dbert.in',
      };

    case 'approved_certified':
      return {
        subject: `Admission Offer: ${cohortName} (Certification Track) — ${domain}`,
        html: wrapWebsiteShell(
          'Aivara Technologies × DBERT Labs',
          'Approved with Certification Track',
          `
            <p>Dear <strong>${safeName}</strong>,</p>
            <p>Congratulations! Following our evaluation of your submission, you have been <strong>Approved for Admission with Certification</strong> in the <strong>${safeCohort}</strong> (${safeDomain} track).</p>
            <p>This dual track pairs active cohort sprint participation with structured milestone evaluation and a DBERT experience credential independently verifiable at <code>https://dbert.in/verify</code>.</p>
            ${notes}
            <div style="background: #faf5ff; border: 1px solid #e9d5ff; border-radius: 6px; padding: 16px; margin: 20px 0;">
              <h3 style="margin-top: 0; font-size: 15px; color: #6b21a8;">Track Highlights:</h3>
              <ul style="padding-left: 20px; margin-bottom: 0; color: #374151;">
                <li>Verified Certificate of Internship &amp; Engineering Experience Letter.</li>
                <li>Direct mentorship from senior production engineers on client repos.</li>
                <li>Code review logs recorded for partner hiring network recommendations.</li>
              </ul>
            </div>
          `,
          'Verify Credentials & Portal',
          'https://dbert.in/verify'
        ),
        text: withAiTextFooter(`Dear ${name},\n\nCongratulations! You have been Approved for Admission with Certification in ${cohortName} (${domain}).${notesText}\n\nWarm regards,\nAivara Technologies & DBERT Labs`),
        campaign: 'cohort_decision',
        preferredAccount: 'admissions@dbert.in',
        replyTo: 'admissions@dbert.in',
      };

    case 'rejected':
      return {
        subject: `Application Update: ${cohortName}`,
        html: wrapWebsiteShell(
          'Aivara Technologies × DBERT Labs',
          'Cohort Application Status',
          `
            <p>Dear <strong>${safeName}</strong>,</p>
            <p>Thank you for applying to the <strong>${safeCohort}</strong> in the <strong>${safeDomain}</strong> track.</p>
            <p>Due to squad capacity limits and high applicant volume for this cycle, we are unfortunately unable to offer you a cohort seat at this time.</p>
            ${notes}
            <p>We encourage you to continue building projects or explore our mentored DBERT Applied Fellowship cohort.</p>
          `,
          'Explore Incubation Cohort',
          'https://dbert.in/enroll/1999'
        ),
        text: withAiTextFooter(`Dear ${name},\n\nThank you for applying to ${cohortName} (${domain}). Due to squad capacity limits, we are unable to offer you a seat in this cycle.${notesText}\n\nSincerely,\nDBERT Admissions Committee`),
        campaign: 'cohort_decision',
        preferredAccount: 'admissions@dbert.in',
        replyTo: 'admissions@dbert.in',
      };
  }
}

export function buildCohortApplicationReceivedTemplate(params: {
  applicantName: string;
  domain: string;
  applicationId: string;
  cohortName?: string;
}): RenderedWebsiteEmail {
  const cohortName = params.cohortName || 'Aivara Technologies × DBERT Hiring Cohort';
  const safeName = escapeHtml(params.applicantName);
  const safeDomain = escapeHtml(params.domain);
  const safeId = escapeHtml(params.applicationId);

  return {
    subject: `Application Received: ${cohortName} — ${params.domain}`,
    html: wrapWebsiteShell(
      'DBERT Admissions Directorate',
      'We Received Your Cohort Application',
      `
        <p>Dear <strong>${safeName}</strong>,</p>
        <p>Thank you for applying to <strong>${escapeHtml(cohortName)}</strong> in the <strong>${safeDomain}</strong> track.</p>
        <div style="background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 6px; padding: 14px 16px; margin: 18px 0;">
          <p style="margin: 0;"><strong>Reference ID:</strong> <code>${safeId}</code></p>
          <p style="margin: 6px 0 0;"><strong>Status:</strong> Under Technical Review</p>
        </div>
        <p>Our engineering review panel evaluates applications on a rolling basis and will notify you via email as soon as a decision is recorded.</p>
      `,
      'Explore DBERT Portal',
      'https://lms.dbert.in/portal'
    ),
    text: withAiTextFooter(`Dear ${params.applicantName},\n\nWe received your application for ${cohortName} (${params.domain}).\nReference ID: ${params.applicationId}\nStatus: Under Technical Review.\n\nRegards,\nDBERT Admissions`),
    campaign: 'cohort_application_received',
    preferredAccount: 'admissions@dbert.in',
    replyTo: 'admissions@dbert.in',
  };
}

export function buildEnrollBalanceSubmittedTemplate(params: {
  candidateName: string;
  domain: string;
  submissionId: string;
  utrNumber: string;
  amount: number;
  certId?: string;
}): RenderedWebsiteEmail {
  const safeName = escapeHtml(params.candidateName);
  const safeDomain = escapeHtml(params.domain);
  const safeId = escapeHtml(params.submissionId);
  const safeUtr = escapeHtml(params.utrNumber);
  const certLine = params.certId ? `<p style="margin: 6px 0 0;"><strong>Certificate ID:</strong> <code>${escapeHtml(params.certId)}</code></p>` : '';

  return {
    subject: `DBERT Enrollment Payment Proof Received (${params.submissionId})`,
    html: wrapWebsiteShell(
      'DBERT Admissions & Finance',
      'Balance Payment Submission Recorded',
      `
        <p>Dear <strong>${safeName}</strong>,</p>
        <p>We have recorded your ₹${params.amount.toLocaleString('en-IN')} enrollment balance submission for the <strong>${safeDomain}</strong> track.</p>
        <div style="background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 6px; padding: 14px 16px; margin: 18px 0;">
          <p style="margin: 0;"><strong>Submission ID:</strong> <code>${safeId}</code></p>
          <p style="margin: 6px 0 0;"><strong>UTR Reference:</strong> <code>${safeUtr}</code></p>
          ${certLine}
          <p style="margin: 6px 0 0;"><strong>Verification Status:</strong> Submitted for Reconciliation (24h SLA)</p>
        </div>
        <p>Once verified by Admissions, your official portal access and credential packet will be activated automatically.</p>
      `,
      'Open LMS Portal',
      'https://lms.dbert.in/portal'
    ),
    text: withAiTextFooter(`Dear ${params.candidateName},\n\nWe received your ₹${params.amount} enrollment submission (${params.submissionId}) for ${params.domain}.\nUTR: ${params.utrNumber}\n\nOur team will verify it within 24 hours.\n\nRegards,\nDBERT Admissions`),
    campaign: 'enroll_balance_submitted',
    preferredAccount: 'admissions@dbert.in',
    replyTo: 'admissions@dbert.in',
  };
}

export function buildGrievanceTicketTemplate(params: {
  name: string;
  ticketId: string;
  category: string;
}): RenderedWebsiteEmail {
  const safeName = escapeHtml(params.name);
  const safeTicket = escapeHtml(params.ticketId);
  const safeCategory = escapeHtml(params.category);
  return {
    subject: `DBERT Grievance Ticket Logged (${params.ticketId})`,
    html: wrapWebsiteShell(
      'DBERT Grievance Redressal Desk',
      'Grievance Ticket Recorded',
      `
        <p>Dear <strong>${safeName}</strong>,</p>
        <p>Your grievance ticket has been logged under category <strong>${safeCategory}</strong>.</p>
        <div style="background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 6px; padding: 14px 16px; margin: 18px 0;">
          <p style="margin: 0;"><strong>Ticket ID:</strong> <code>${safeTicket}</code></p>
          <p style="margin: 6px 0 0;"><strong>Acknowledgement SLA:</strong> 48 hours</p>
          <p style="margin: 6px 0 0;"><strong>Reasoned Resolution SLA:</strong> 7 business days</p>
        </div>
        <p>Grievance Officer: Abhinav Sharma (<code>support@dbert.in</code>, +91 89580 06294).</p>
      `,
      'View Grievance Policy',
      'https://dbert.in/grievance'
    ),
    text: withAiTextFooter(`Dear ${params.name},\n\nYour grievance ticket ${params.ticketId} (${params.category}) has been logged.\nAcknowledgement SLA: 48 hours. Resolution SLA: 7 business days.\nGrievance Officer: Abhinav Sharma (support@dbert.in, +91 89580 06294).`),
    campaign: 'grievance_ticket_ack',
    preferredAccount: 'support@dbert.in',
    replyTo: 'support@dbert.in',
  };
}

export function buildGrievanceInternalAlertTemplate(params: {
  ticketId: string;
  name: string;
  email: string;
  category: string;
  referenceId: string;
  summary: string;
}): RenderedWebsiteEmail {
  return {
    subject: `[GRIEVANCE] ${params.ticketId} — ${params.category}`,
    html: wrapWebsiteShell(
      'Internal Grievance Alert',
      `New Ticket: ${params.ticketId}`,
      `
        <p><strong>Submitter:</strong> ${escapeHtml(params.name)} (${escapeHtml(params.email)})</p>
        <p><strong>Category:</strong> ${escapeHtml(params.category)}</p>
        <p><strong>Reference ID:</strong> ${escapeHtml(params.referenceId || 'N/A')}</p>
        <p><strong>Summary:</strong></p>
        <p style="background:#f4f4f5;padding:12px;border-radius:6px;white-space:pre-wrap;">${escapeHtml(params.summary)}</p>
      `,
      'Open Grievance Page',
      'https://dbert.in/grievance'
    ),
    text: withAiTextFooter(`New grievance ticket ${params.ticketId}\nFrom: ${params.name} <${params.email}>\nCategory: ${params.category}\nRef: ${params.referenceId || 'N/A'}\n\n${params.summary}`),
    campaign: 'grievance_internal_alert',
    preferredAccount: 'support@dbert.in',
    replyTo: params.email,
  };
}

export function buildContactInquiryTemplate(params: {
  name: string;
  subject: string;
  inquiryId: string;
}): RenderedWebsiteEmail {
  return {
    subject: `We received your message: ${params.subject}`,
    html: wrapWebsiteShell(
      'DBERT Concierge Desk',
      'Message Received',
      `
        <p>Hi <strong>${escapeHtml(params.name)}</strong>,</p>
        <p>Thank you for contacting DBERT regarding <strong>${escapeHtml(params.subject)}</strong>.</p>
        <p>Your inquiry reference is <code>${escapeHtml(params.inquiryId)}</code>. A member of our team will respond within 1 business day.</p>
      `,
      'Visit DBERT',
      'https://dbert.in'
    ),
    text: withAiTextFooter(`Hi ${params.name},\n\nThank you for contacting DBERT regarding "${params.subject}".\nReference ID: ${params.inquiryId}\nOur team will respond within 1 business day.\n\nRegards,\nDBERT Concierge`),
    campaign: 'contact_inquiry',
    preferredAccount: 'contactus@dbert.in',
    replyTo: 'contactus@dbert.in',
  };
}

export function buildConsultationBookingTemplate(params: {
  name: string;
  serviceType: string;
  bookingId: string;
  preferredDate?: string | null;
}): RenderedWebsiteEmail {
  return {
    subject: `Consultation Request Confirmed: ${params.serviceType}`,
    html: wrapWebsiteShell(
      'DBERT Engineering Advisory',
      'Consultation Request Received',
      `
        <p>Hi <strong>${escapeHtml(params.name)}</strong>,</p>
        <p>We have received your architectural consultation request for <strong>${escapeHtml(params.serviceType)}</strong>.</p>
        <div style="background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 6px; padding: 14px 16px; margin: 18px 0;">
          <p style="margin: 0;"><strong>Booking ID:</strong> <code>${escapeHtml(params.bookingId)}</code></p>
          ${params.preferredDate ? `<p style="margin: 6px 0 0;"><strong>Preferred Date:</strong> ${escapeHtml(params.preferredDate)}</p>` : ''}
        </div>
        <p>Our engineering lead will follow up with calendar slots shortly.</p>
      `,
      'Explore DBERT Services',
      'https://dbert.in'
    ),
    text: withAiTextFooter(`Hi ${params.name},\n\nWe received your consultation request for ${params.serviceType} (Booking ID: ${params.bookingId}). Our engineering lead will share calendar slots shortly.\n\nRegards,\nDBERT Advisory`),
    campaign: 'consultation_booking',
    preferredAccount: 'contactus@dbert.in',
    replyTo: 'contactus@dbert.in',
  };
}

export function buildDemoRequestTemplate(params: {
  name: string;
  productName: string;
  requestId: string;
}): RenderedWebsiteEmail {
  return {
    subject: `Demo Request Received: ${params.productName} | DBERT`,
    html: wrapWebsiteShell(
      'DBERT Product Concierge',
      'Demo Request Confirmed',
      `
        <p>Hi <strong>${escapeHtml(params.name)}</strong>,</p>
        <p>Thank you for requesting a live walkthrough of <strong>${escapeHtml(params.productName)}</strong>.</p>
        <p>Your request reference is <code>${escapeHtml(params.requestId)}</code>. Our product specialist will reach out shortly to schedule your personalized demo.</p>
      `,
      'Explore DBERT Labs',
      'https://dbert.in'
    ),
    text: withAiTextFooter(`Hi ${params.name},\n\nThank you for requesting a demo of ${params.productName} (Ref: ${params.requestId}). Our product specialist will reach out shortly.\n\nRegards,\nDBERT Concierge`),
    campaign: 'demo_request',
    preferredAccount: 'contactus@dbert.in',
    replyTo: 'contactus@dbert.in',
  };
}
