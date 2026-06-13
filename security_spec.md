# Security Specification - Cuentas Claros

## Data Invariants
- A record must have a `clientName`, `amount`, `type`, `createdAt`, and `userId`.
- The `type` must be either 'CXC' (Accounts Receivable) or 'CXP' (Accounts Payable).
- `amount` and `payment` must be non-negative numbers.
- `userId` must match the authenticated user's UID.
- `createdAt` must be the server time of creation.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Creating a record with someone else's `userId`.
2. **Type Malformation**: Sending `type: 'INVALID'`.
3. **Negative Value**: Sending `amount: -100`.
4. **Invalid String Size**: Sending an extremely long `clientName` (1MB+).
5. **Unauthorized Read**: Trying to list records belonging to another `userId`.
6. **Shadow Field**: Adding `isVerified: true` to the document.
7. **Timestamp Fraud**: Sending a custom `createdAt` date from the past.
8. **Missing Required Field**: Sending a record without `amount`.
9. **Debt Modification**: A user trying to update a record they don't own.
10. **ID Poisoning**: Using a 2KB string as the document ID for a record.
11. **Type Poisoning**: Sending `amount` as a string instead of a number.
12. **Public Write**: Trying to create a record without being authenticated.

## The Test Runner
A `firestore.rules.test.ts` would verify that all these cases return `PERMISSION_DENIED`.
