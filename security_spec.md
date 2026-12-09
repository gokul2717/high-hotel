# Spice Route Indian Hotel — Security Specification

## 1. Data Invariants
1. **Menu Item Integrity**: Only a verified Admin (`isAdmin()`) may create, update, or delete dishes in `/menuItems/{itemId}` or hide built-in dishes in `/menuOverrides/{itemId}`. Public guests may read `/menuItems` and `/menuOverrides` to browse the menu.
2. **Bill Generation Integrity**: Only a verified Admin (`isAdmin()`) may create, read, list, or delete finalized GST bills in `/bills/{billId}`. Every bill must set `createdBy == request.auth.uid` and `createdAt == request.time`, and `items` must be a non-empty bounded list (`1 <= size <= 50`).
3. **Privilege Escalation Prevention**: Only an existing verified Admin (bootstrapped email `blackmonster805@gmail.com` with `email_verified == true` or existing `/admins/{uid}`) may read the `/admins` list or add/remove documents in `/admins/{adminUid}`. No unauthenticated or non-admin user can write to `/admins`.
4. **Input & ID Bounds**: All document IDs must match `^[a-zA-Z0-9_-]+$` and be `<= 128` characters. All strings have explicit `size()` limits matching `firebase-blueprint.json`.

## 2. Dirty Dozen Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated Menu Write**: `create /menuItems/bad1` with `auth == null`.
2. **Non-Admin Menu Write**: `create /menuItems/bad2` by signed-in non-admin user.
3. **Unverified Admin Email Spoof**: `create /menuItems/bad3` with `email == 'blackmonster805@gmail.com'` and `email_verified == false`.
4. **Shadow Field Injection on MenuItem**: `create /menuItems/bad4` by Admin including extra key `isFeatured: true`.
5. **Invalid Session Enum**: `create /menuItems/bad5` by Admin with `session: 'midnight'`.
6. **Negative Price Injection**: `create /menuItems/bad6` by Admin with `price: -50`.
7. **Oversized Document ID Poisoning**: `create /menuItems/<150-char-id>` by Admin.
8. **Non-Admin Bill Creation**: `create /bills/bill1` by signed-in non-admin user.
9. **Bill Creator Spoofing**: `create /bills/bill2` by Admin with `createdBy: 'other-uid'`.
10. **Client Timestamp Forgery**: `create /bills/bill3` by Admin with `createdAt: <past timestamp>`.
11. **Unbounded Bill Items Array**: `create /bills/bill4` by Admin with `items: []` or `items.size() > 50`.
12. **Self-Admin Escalation**: `create /admins/attackerUid` by non-admin signed-in user.
