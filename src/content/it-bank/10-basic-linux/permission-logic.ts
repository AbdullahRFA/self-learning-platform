export type Permission = "read" | "write" | "execute";
export type PermissionGroup = "owner" | "group" | "others";

export type PermissionBits = Record<PermissionGroup, Record<Permission, boolean>>;

const permissionValue: Record<Permission, number> = {
  read: 4,
  write: 2,
  execute: 1,
};

const groups: readonly PermissionGroup[] = ["owner", "group", "others"];
const permissions: readonly Permission[] = ["read", "write", "execute"];
const permissionSymbol: Record<Permission, string> = { read: "r", write: "w", execute: "x" };

export function permissionGroupValue(bits: PermissionBits, group: PermissionGroup): number {
  return permissions.reduce((sum, permission) => sum + (bits[group][permission] ? permissionValue[permission] : 0), 0);
}

export function permissionsToOctal(bits: PermissionBits): string {
  return groups.map((group) => permissionGroupValue(bits, group)).join("");
}

export function permissionGroupSymbolic(bits: PermissionBits, group: PermissionGroup): string {
  return permissions.map((permission) => bits[group][permission] ? permissionSymbol[permission] : "-").join("");
}
