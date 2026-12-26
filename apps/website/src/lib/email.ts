/**
 * Unified Email Dispatch Utility for DBERT Website (`dbert.in`).
 *
 * Routes every transactional email through the EC2 Portal Durable Outbox
 * (`POST ${PORTAL_OUTBOX_URL}/cron/email-outbox/enqueue` with `X-Cron-Key`),
 * which persists to PostgreSQL and dispatches immediately via cPanel PHP relay
 * (`https://mailer.dbert.in/send`), leaving failed/rate-limited sends in `RETRYING`
 * for the Local Control Center worker.
 *
 * Falls back to direct `CPANEL_EMAIL_API_URL` / `EMAIL_API_ENDPOINT` when
 * `PORTAL_OUTBOX_URL` is unset, or placeholder logging in local dev.
 */

import {
  CohortDecisionType,
  RenderedWebsiteEmail,
  buildCohortDecisionTemplate,
  buildCohortApplicationReceivedTemplate,
  buildEnrollBalanceSubmittedTemplate,
  buildGrievanceTicketTemplate,
  buildGrievanceInternalAlertTemplate,
  buildContactInquiryTemplate,
  buildConsultationBookingTemplate,
  buildDemoRequestTemplate,
} from './email-templates';

export type { CohortDecisionType, RenderedWebsiteEmail };
export {
  buildCohortDecisionTemplate,
  buildCohortApplicationReceivedTemplate,
  buildEnrollBalanceSubmittedTemplate,
  buildGrievanceTicketTemplate,
  buildGrievanceInternalAlertTemplate,
  buildContactInquiryTemplate,
  buildConsultationBookingTemplate,
  buildDemoRequestTemplate,
};

export interface SendCohortEmailParams {
  to: string;
  applicantName: string;
  decision: CohortDecisionType;
  domain: string;
  adminNotes?: string;
  cohortName?: string;
}

export interface EmailDispatchResult {
  success: boolean;
  log: string;
  dispatchedAt: Date;
  provider: 'portal_outbox' | 'external_api' | 'placeholder';
}

export function getCohortEmailTemplate(params: SendCohortEmailParams) {
  const tpl = buildCohortDecisionTemplate(params);
  return {
    subject: tpl.subject,
    headline: tpl.subject,
    bodyHtml: tpl.html,
    bodyText: tpl.text,
  };
}

export async function dispatchWebsiteEmail(params: {
  to: string;
  recipientName?: string;
  template: RenderedWebsiteEmail;
  dedupeKey?: string;
}): Promise<EmailDispatchResult> {
  const now = new Date();
  const recipient = (params.to || '').trim().toLowerCase();
  if (recipient === 'nch-ca@gov.in' || recipient.endsWith('@nch-ca.gov.in')) {
    return {
      success: false,
      log: '[Blocked Recipient] Automated email to nch-ca@gov.in is prohibited; resolve directly on consumerhelpline.gov.in.',
      dispatchedAt: now,
      provider: 'placeholder',
    };
  }
  const portalBase = (
    process.env.PORTAL_OUTBOX_URL ||
    process.env.INTERNAL_PORTAL_URL ||
    'http://127.0.0.1:5001'
  ).replace(/\/+$/, '');
  const cronKey = process.env.CRON_SECRET || '';
  const cpanelUrl = process.env.CPANEL_EMAIL_API_URL || process.env.EMAIL_API_ENDPOINT || '';
  const cpanelKey = process.env.CPANEL_EMAIL_API_KEY || process.env.EMAIL_API_KEY || '';

  // 1. Primary path: Durable EC2 Portal Outbox (persists + immediately tries cPanel)
  if (cronKey) {
    try {
      const res = await fetch(`${portalBase}/cron/email-outbox/enqueue`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Cron-Key': cronKey,
        },
        body: JSON.stringify({
          to: params.to,
          recipient_name: params.recipientName || '',
          subject: params.template.subject,
          html: params.template.html,
          text: params.template.text,
          campaign: params.template.campaign,
          preferred_account: params.template.preferredAccount,
          reply_to: params.template.replyTo,
          source_app: 'website',
          dedupe_key: params.dedupeKey,
          attempt_immediate: true,
        }),
        signal: AbortSignal.timeout(10000),
      });

      const responseText = await res.text().catch(() => '');
      if (res.ok) {
        return {
          success: true,
          log: `[Portal Outbox Enqueued]: ${params.template.campaign} for ${params.to} -> ${responseText.slice(0, 220)}`,
          dispatchedAt: now,
          provider: 'portal_outbox',
        };
      }
      console.warn(`[Website Email Outbox HTTP ${res.status}]: ${responseText.slice(0, 200)}`);
    } catch (err) {
      console.warn('[Website Email Outbox Network]:', err instanceof Error ? err.message : String(err));
    }
  }

  // 2. Fallback: Direct cPanel Mailer / External API endpoint if configured
  if (cpanelUrl) {
    try {
      const res = await fetch(cpanelUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(cpanelKey ? { 'X-API-Key': cpanelKey, Authorization: `Bearer ${cpanelKey}` } : {}),
        },
        body: JSON.stringify({
          to: params.to,
          recipientName: params.recipientName,
          subject: params.template.subject,
          html: params.template.html,
          text: params.template.text,
          preferred_account: params.template.preferredAccount,
          reply_to: params.template.replyTo,
          campaign: params.template.campaign,
          timestamp: now.toISOString(),
        }),
        signal: AbortSignal.timeout(10000),
      });

      const responseText = await res.text().catch(() => '');
      if (!res.ok) {
        return {
          success: false,
          log: `[External Email API Error ${res.status}]: ${responseText.slice(0, 300)}`,
          dispatchedAt: now,
          provider: 'external_api',
        };
      }

      return {
        success: true,
        log: `[External Email API Success]: Dispatched to ${params.to} via ${cpanelUrl}. Response: ${responseText.slice(0, 200)}`,
        dispatchedAt: now,
        provider: 'external_api',
      };
    } catch (err) {
      return {
        success: false,
        log: `[External Email API Exception]: ${err instanceof Error ? err.message : String(err)}`,
        dispatchedAt: now,
        provider: 'external_api',
      };
    }
  }

  // 3. Development / Staging Placeholder Mode (fail closed in production!)
  const logMessage = `[EMAIL UNCONFIGURED] Campaign '${params.template.campaign}' for ${params.to}. Subject: "${params.template.subject}" (Configure CRON_SECRET + PORTAL_OUTBOX_URL or CPANEL_EMAIL_API_URL)`;
  console.warn(logMessage);

  return {
    success: process.env.NODE_ENV !== 'production',
    log: logMessage,
    dispatchedAt: now,
    provider: 'placeholder',
  };
}

export async function callCohortEmailApi(params: SendCohortEmailParams): Promise<EmailDispatchResult> {
  const template = buildCohortDecisionTemplate(params);
  return dispatchWebsiteEmail({
    to: params.to,
    recipientName: params.applicantName,
    template,
  });
}
