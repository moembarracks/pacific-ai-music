# PAM Assistant, Financial Accountability & Customer Service Specification

**Status:** Approved direction for engineering design; implementation not yet complete.  
**Product owner:** Pacific AI Music founder/director.  
**Principle:** One accountable PAM operating system, with role-appropriate records and communications.

## 1. Objective

Alathreem / PAM Assistant is to become a practical operational assistant for management, directors, creators, customers and authorised support staff. It must help prepare reliable records, explain account activity, produce printable reports and coordinate customer service. It must never invent figures, conceal adjustments or independently approve sensitive decisions.

This specification defines the target capability. It is not a claim that the services are already live.

## 2. Financial accountability and history

### 2.1 Financial record foundation

Build a proper accounting sub-ledger with immutable source transactions and a balanced double-entry general ledger. Every posted financial event must have:
- Unique transaction, journal and reference identifiers.
- Effective date, posting timestamp, currency (PGK or USD), amount in minor units, and source.
- Debit and credit accounts that balance within each currency.
- Related sale, subscription, licence, invoice, refund, chargeback, payout or adjustment reference where applicable.
- Actor / system source, approval record, reason and audit timestamp.
- Reversal or correcting journal rather than silent deletion or overwriting.

Use separate currency books or currency-aware journals; never add PGK and USD into one total without a clearly disclosed conversion rate, source and conversion date. Preserve original currency values.

### 2.2 PAM business rules to preserve

- The approved planning split remains 85% creator / rights-owner pool and 15% PAM commission, subject to the relevant signed agreement and transaction rules.
- The proposed 2% copyright-protection charge is not to be automatically deducted or included in calculations until its payer, calculation base, treatment, disclosure and accounting destination are formally approved.
- Creator funds and company operating funds must be separately identifiable in the ledger and bank reconciliation.
- K50 minimum payout remains a policy setting, not proof that a payout has been made.
- All prices and customer charges must be shown before a customer commits.
- No live collection, settlement, refunds or creator payouts until company registration, business banking, payment-provider onboarding, compliance and reconciliation controls are ready.

### 2.3 Management and director reporting

Authorised management / director reports should include:
- Income and expenditure summary; profit/loss view when supported by complete accounting data.
- Cash and bank reconciliation by account and currency.
- Sales, subscriptions, licensing and refunds.
- PAM commission and creator/rights-owner payable balances.
- Payout requests, approvals, completed payments and outstanding liabilities.
- Aged receivables/payables, disputed transactions and chargebacks.
- Monthly, quarterly and annual comparisons.
- Transaction register, journal register and change / approval history.
- Exceptions, missing evidence and unreconciled balances.

Reports must show reporting period, generation time, currency, filters, data completeness, preparer and approver. Draft, unreconciled and management-approved reports must be visibly distinguished.

### 2.4 Customer and creator statements

Each customer or creator may access only their own permitted records:
- Receipts and invoices for their purchases.
- Subscription status and renewal / cancellation history.
- Their music/licence purchases and permitted usage details.
- Creator earnings statement, deductions and calculation breakdown.
- Payout request and payout status/history.
- Refunds, disputes and adjustments affecting their account.

Never expose another customer's identity, contact details, transactions, creator earnings or private case notes.

## 3. Ready-to-print and export centre

Provide consistent branded reports in all three formats:
- **PDF:** print-ready, page numbers, clear headings, reporting period, currency, generated date and approval status.
- **Word (.docx):** editable narrative reports, letters, meeting papers, management commentary and customer correspondence.
- **Excel (.xlsx):** structured transaction rows, filters, totals, formulas, currency separation and reconciliation sheets.

Standard report pack:
1. Director / management monthly pack.
2. Income and expenditure report.
3. Sales and subscription register.
4. Creator earnings and payable statement.
5. Payout and bank reconciliation report.
6. Customer invoice / receipt / account statement.
7. Creator account statement.
8. Licensing and royalty report.
9. Refund, dispute and adjustment register.
10. Customer service case and resolution report.
11. Audit and approval history.

Exports must be generated from authorised server-side records, not browser demo values. Each file must carry a report ID and a snapshot timestamp. Excel exports must not contain hidden customer data outside the requested scope. PDF/Word exports should be accessible and readable on mobile and when printed.

## 4. Customer service centre

Build a real PAM Help & Customer Service Centre with:
- Authenticated customer/creator case submission and a public pre-login enquiry route with anti-spam protection.
- Unique case number, category, priority, status, created date and response history.
- Categories: account/access, subscription, purchase/receipt, creator earnings/payout, music/licensing, copyright/ownership, technical issue, privacy/data request and general enquiry.
- Assignment to an authorised support queue or named staff member.
- Internal notes separated from customer-visible replies.
- Attachments only through secure, size/type-restricted storage and access policies.
- Response-time targets, escalation, resolution reason and customer feedback.
- Full event history: opened, assigned, replied, escalated, resolved, reopened and closed.

Sensitive rights, estate, cultural permission, payment and privacy cases must be routed to appropriately authorised reviewers. Support staff must not change ownership, approve rights, alter balances or release payments merely because a ticket requests it.

## 5. PAM electronic messaging and notifications

Provide a central inbox / notification centre with:
- In-app notifications for account, application, case, licensing, purchase and payout status.
- Email delivery for receipts, account notices, case replies and important service announcements.
- Optional SMS or WhatsApp only after selecting an approved provider, obtaining required consent and configuring sender identity and delivery controls.
- Notification preferences, unsubscribe controls where legally required, delivery status, retry handling and message history.
- Templates with approved wording, language, links and sender identity.
- Urgent security notices and operational alerts separated from marketing messages.
- Delivery receipts / provider IDs where available; never label a message delivered merely because it was queued.

Do not send passwords, verification codes, full bank details, identity-document data or confidential case evidence in ordinary notifications. Use secure sign-in links to view sensitive information.

## 6. Alathreem assistant responsibilities and limits

Alathreem should be able to:
- Answer questions using the signed-in user's authorised account data.
- Explain a transaction or statement using its source records.
- Draft reports, letters, receipts and case replies for authorised review.
- Summarise trends, outstanding cases and reconciliation exceptions.
- Prepare PDF, Word and Excel export requests.
- Translate support messages while flagging legal, licensing, cultural and financial wording for human review.
- Create a support case or draft notification when the user confirms the action.
- Route uncertain or sensitive issues to a human officer.

Alathreem must not:
- Invent missing financial data or silently estimate actual balances.
- post or edit ledger entries without an approved workflow;
- approve or release payouts, refunds, ownership transfers, licences or account suspensions on its own;
- disclose records outside the caller's role;
- send bulk or sensitive external messages without authorised approval;
- treat an AI summary as the accounting source of truth.

Every assistant action that reads sensitive data, drafts a report, creates a case or proposes a message should be logged. External financial reports and sensitive customer messages require human approval.

## 7. Roles and access

| Role | Permitted view / actions |
|---|---|
| Director / Founder | Full authorised business oversight, approval queue, financial summaries, audit history and export approval. |
| Finance manager | Ledger, reconciliations, invoices, liabilities and financial report preparation; no authority beyond assigned approvals. |
| Customer service manager | Case queue, customer-visible correspondence, service metrics and escalation; no unrestricted finance or rights access. |
| Support officer | Assigned cases and minimum customer details required to resolve them; no internal finance ledger access. |
| Creator | Own creator profile, submissions, licences, earnings statements and payout history. |
| Customer / buyer | Own purchases, invoices, subscriptions, support cases and notification preferences. |
| Auditor / reviewer | Read-only access to specifically authorised records and audit evidence. |

Use individual accounts, least privilege, MFA where available, row-level security, server-side authorization and immutable audit history. Never rely on hidden UI controls as security.

## 8. Core data services to implement

Design and review secure services for:
- Chart of accounts, accounting periods, journal headers and journal lines.
- Financial source events, reconciliation batches and bank statement matching.
- Invoices, receipts, credit notes and customer statements.
- Creator payable statements and payout approvals.
- Support cases, case messages, assignments, attachments and case events.
- Notification preferences, templates, outbound messages and delivery attempts.
- Report jobs, generated-file metadata, access logs and approvals.
- Role assignments and privileged-action audit events.

Existing PAM tables for plans, subscriptions, marketplace sales and creator payouts are useful operational sources, but they are not by themselves a complete accounting ledger. Do not treat their current existence as proof of complete financial history or reconciliation.

## 9. Delivery sequence and acceptance gates

**Phase A — Foundation and governance**
- Approve chart of accounts, accounting policies, fee treatment, role matrix, retention rules and report templates.
- Map existing PAM sales, subscriptions and payout records to accounting events.
- Confirm company/bank/provider readiness dependencies.

**Phase B — Secure data and history**
- Design schema, RLS, privileged server functions, immutable journals and audit events.
- Test that customer/creator accounts cannot access other users' records.
- Test balanced journals, reversals, currency separation and reconciliation.

**Phase C — Reports and exports**
- Generate PDF, DOCX and XLSX from verified records.
- Test totals against source ledger, pagination, print layouts, access permissions and export logs.

**Phase D — Customer service and messaging**
- Deploy case intake, staff queues, replies, notifications, delivery tracking and preferences.
- Test spam controls, attachment access, escalation and delivery failures.

**Phase E — Alathreem integration**
- Connect only approved read/action tools, with role checks and human approval gates.
- Test prompt injection, data leakage, inaccurate summaries, failed sends and auditability.

**Launch acceptance:** no financial export or customer message may be labelled official unless it is generated from verified records, passes access controls, and shows its approval / delivery status accurately.

## 10. Current status

This document is an engineering specification committed for review. No new financial ledger, report export engine, customer service ticketing backend or production messaging provider is claimed as implemented by this document. Existing Alathreem UI, local notification demonstration, Supabase operational tables and founder dashboard are starting points only.