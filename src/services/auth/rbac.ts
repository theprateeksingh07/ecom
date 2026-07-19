export type UserRole = 'CUSTOMER' | 'ADMIN' | 'FULFILLMENT_MANAGER';

export type Permission =
  | 'read:products'
  | 'write:products'
  | 'read:orders'
  | 'write:orders'
  | 'manage:inventory'
  | 'manage:users'
  | 'access:admin';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  CUSTOMER: ['read:products', 'read:orders'],
  FULFILLMENT_MANAGER: [
    'read:products',
    'read:orders',
    'write:orders',
    'manage:inventory',
    'access:admin',
  ],
  ADMIN: [
    'read:products',
    'write:products',
    'read:orders',
    'write:orders',
    'manage:inventory',
    'manage:users',
    'access:admin',
  ],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}
