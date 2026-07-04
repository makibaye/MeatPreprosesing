import { createAccessControl } from "better-auth/plugins/access";

export const ac = createAccessControl({
  user: ["read", "create", "update:own", "update:any", "delete"],
  content: ["read", "create", "update", "delete"],
  settings: ["read", "create", "update", "delete"],
  adminPanel: ["read", "create", "update", "delete", "access"],
});

export const roles = {
  viewer: ac.newRole({
    user: ["read"],
    content: ["read"],
  }),

  editor: ac.newRole({
    user: ["read", "update:own"],
    content: ["read", "create", "update"],
  }),

  admin: ac.newRole({
    user: ["read", "create", "update:own", "update:any", "delete"],
    content: ["read", "create", "update", "delete"],
    settings: ["read", "create", "update", "delete"],
    adminPanel: ["read", "create", "update", "delete", "access"],
  }),

  "farm-manager": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
  }),

  veterinarian: ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
  }),

  "plant-manager": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update", "delete"],
  }),

  "qc-inspector": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
  }),

  "warehouse-manager": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
  }),

  "sales-officer": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
  }),

  "compliance-officer": ac.newRole({
    user: ["read"],
    content: ["read", "create", "update"],
    settings: ["read"],
  }),
} as const;

export type AppRole = keyof typeof roles;
