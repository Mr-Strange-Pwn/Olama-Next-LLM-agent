# Database design

## Entity relationship model

```text
User 1 --- * Membership * --- 1 Organization
Organization 1 --- * Transaction
```

### User

Stores identity and password hash. The password itself is never stored.

### Organization

Represents a tenant/workspace. Its `slug` is unique.

### Membership

Join entity between User and Organization. It stores the role because one user can be an OWNER in one workspace and a MEMBER in another.

The composite unique key `(userId, organizationId)` prevents duplicate membership. The index `(organizationId, role)` supports organization-scoped role queries.

### Transaction

Belongs to exactly one organization. Amount is stored as integer paise (`amountCents` naming retained for generic minor units) to avoid floating-point currency errors. Production systems should model currency and decimal/minor-unit rules explicitly.

## Migration workflow

```bash
npx prisma migrate dev --name describe_change
npx prisma generate
```

For production:

```bash
npx prisma migrate deploy
```

Do not use `migrate dev` against production. Review generated SQL for risky changes and take backups before migrations.
