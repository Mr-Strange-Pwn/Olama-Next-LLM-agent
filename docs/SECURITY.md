# Security review checklist

This is a learning reference, not a security-audited production service.

Before public launch:

- [ ] Rotate all secrets and remove demo credentials.
- [ ] Add login/register rate limiting and abuse protection.
- [ ] Add email verification and password reset.
- [ ] Add account lockout / credential stuffing protections appropriate to risk.
- [ ] Add organization switching with server-validated membership.
- [ ] Centralize authorization checks for every mutation.
- [ ] Add explicit OWNER/ADMIN/MEMBER permission matrix.
- [ ] Add tenant-isolation tests for every API and server action.
- [ ] Add rate limiting and token/cost budgets to AI endpoints.
- [ ] Add input/output moderation appropriate to use case.
- [ ] Add AI provider timeout, cancellation and robust stream error handling.
- [ ] Add audit events for role, billing and data changes.
- [ ] Add secure headers, CSP, origin/CSRF review and cookie configuration.
- [ ] Use managed secrets; never commit `.env`.
- [ ] Configure database backups, restore drills and connection pooling.
- [ ] Add error monitoring, structured logs and privacy-safe telemetry.
- [ ] Review dependency vulnerabilities and update packages.
- [ ] Add retention/deletion policy and privacy notice.
