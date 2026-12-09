/**
 * Reference security rule verification spec matching security_spec.md ("Dirty Dozen").
 * Run against Firebase Emulator Suite when testing locally with @firebase/rules-unit-testing.
 */
export const DIRTY_DOZEN_CASES = [
  { name: 'Unauthenticated Menu Write', path: 'menuItems/bad1', shouldFail: true },
  { name: 'Non-Admin Menu Write', path: 'menuItems/bad2', shouldFail: true },
  { name: 'Unverified Admin Email Spoof', path: 'menuItems/bad3', shouldFail: true },
  { name: 'Shadow Field Injection on MenuItem', path: 'menuItems/bad4', shouldFail: true },
  { name: 'Invalid Session Enum', path: 'menuItems/bad5', shouldFail: true },
  { name: 'Negative Price Injection', path: 'menuItems/bad6', shouldFail: true },
  { name: 'Oversized Document ID Poisoning', path: `menuItems/${'a'.repeat(150)}`, shouldFail: true },
  { name: 'Non-Admin Bill Creation', path: 'bills/bill1', shouldFail: true },
  { name: 'Bill Creator Spoofing', path: 'bills/bill2', shouldFail: true },
  { name: 'Client Timestamp Forgery', path: 'bills/bill3', shouldFail: true },
  { name: 'Unbounded Bill Items Array', path: 'bills/bill4', shouldFail: true },
  { name: 'Self-Admin Escalation', path: 'admins/attackerUid', shouldFail: true },
];
