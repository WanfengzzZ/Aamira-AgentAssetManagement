# Aamira Privacy Policy

We take your privacy seriously. This Policy describes how we **collect, use, store, and share** your information when providing the Aamira service.

By using the Service, you consent to the processing of your information in accordance with this Policy. If you do not agree, please do not use the Service.

---

## 1. Information We Collect

### 1.1 Information You Provide

- **Account info**: Email address (used for login authentication)
- **Device info**: Device name, OS, CLI version (auto-collected by CLI when you run `aam login`, used for device management)
- **User content**: Agent configs, memory, MCP configs, skills, etc. that you actively upload

### 1.2 Information Collected Automatically

- **Usage logs**: API call timestamps, endpoints, response codes, IP, User-Agent (for security audit and service improvement)
- **Error info**: Stack traces and context on service exceptions (for troubleshooting)

### 1.3 What We Do **Not** Collect

- Any local IDE files **not uploaded via `aam backup` / `aam sync`**
- Your code repository contents (unless you explicitly upload them as assets)
- Browser history or third-party cookie tracking data (we **do not use** third-party advertising / analytics SDKs)

## 2. How We Use Information

We use collected information **only to**:

1. Provide the Service (auth, backup, sync, migration)
2. Prevent fraud and abuse (rate limiting, anomalous login detection)
3. Improve product experience (aggregated usage patterns, **not individual targeting**)
4. Notify you of account security or service changes via email when necessary
5. Comply with legal and regulatory requirements

We **will not**:

- Sell or rent your information to any third party
- Use it for advertising targeting
- Use it to train AI models

## 3. Storage and Security

### 3.1 Storage Location

All your data is stored in **Tencent CloudBase, Shanghai region**. We leverage cloud-provider-grade:

- Encrypted database storage (AES-256)
- HTTPS / TLS 1.3 end-to-end encryption
- Multi-replica redundant backup
- Access control and audit logs

### 3.2 Retention

- User content: Lifetime of your account; permanently purged within 30 days after account deletion
- Usage logs: Retained for 90 days
- Error logs: Retained for 30 days

### 3.3 Breach Response

In case of a data breach, within **72 hours** we will:
- Notify affected users
- Assess impact scope
- Take remediation measures
- Report to regulators as required by law

## 4. Information Sharing

We **only** share your information in the following cases:

### 4.1 Service-Necessary Third Parties

- **Tencent CloudBase**: As infrastructure provider, governed by their [privacy policy](https://privacy.qq.com)
- **Third-party email service**: For sending verification codes / magic link emails, governed by their respective privacy policies

### 4.2 Legal Requirements

We may disclose your information based on valid legal requirements (court orders, regulatory authority). We will notify you if not prohibited by law.

### 4.3 Business Changes

In a merger, acquisition, or asset transfer, your information may be transferred to the successor; the successor will be bound by equivalent or stricter privacy obligations. We will notify you **30 days in advance** via email.

## 5. Your Rights

### 5.1 Right to Access

You can view and export all your data anytime via the Web console or `aam export` CLI command.

### 5.2 Right to Rectification

You can update your account information via [Settings](/settings).

### 5.3 Right to Deletion

You can trigger data deletion via [Settings](/settings) → Delete Account. The system will permanently purge within **30 days**:
- All your user content
- Your account information (anonymized aggregated stats may be retained)
- Your device binding records

Some logs (e.g., anti-fraud records) may be retained longer to fulfill legal obligations but will not be linked to your identity.

### 5.4 Right to Data Portability

You can export all assets in standard JSON format via `aam export --format json` for migration to other services.

## 6. Cookies and Local Storage

### 6.1 We Use

- **localStorage**: Only stores your language preference (`aam-locale`), theme preference (`aam-theme`), JWT login credential
- **sessionStorage**: Temporarily stores OTP state during login

### 6.2 We Do **Not** Use

- Third-party cookies
- User behavior tracking cookies
- Cross-site tracking mechanisms

## 7. Children's Privacy

The Service is **not directed at children under 14**. If we discover a child has used the Service without guardian consent, we will immediately delete their account and data.

## 8. Cross-Border Data Transfer

If you access the Service from outside China, your data is still stored within China. If we open overseas regions in the future, we will notify and obtain your consent.

## 9. Policy Updates

We may modify this Policy from time to time. Material changes will be communicated via email **14 days in advance** and prominently posted on the website.

## 10. Contact Us

> Aamira is currently operated by an independent maintainer with no registered business entity. For any questions about this Policy or to exercise your rights, please use the single channel below:

- **Feedback & privacy questions**: [GitHub Issues · aam-feedback](https://github.com/WanfengzzZ/aam-feedback/issues) (public repository — please avoid pasting sensitive data in issues; if your matter requires confidentiality, prefix the issue title with "private" and the maintainer will reply via GitHub direct message)
- **Response time**: Within 5 business days; account-security requests are prioritized within 24 hours
