import * as Icons from "../icons";

export interface SidebarSubItem {
  title: string;
  url: string;
}

export interface SidebarItem {
  title: string;
  url?: string;
  icon: any;
  items: SidebarSubItem[];
}

export interface SidebarSection {
  label: string;
  items: SidebarItem[];
}

export const NAV_DATA: SidebarSection[] = [
  {
    label: "OPERATIONS",
    items: [
      {
        title: "Dashboard",
        url: "/",
        icon: Icons.HomeIcon,
        items: [],
      },
      {
        title: "Cattle Profile",
        url: "/animals",
        icon: Icons.User,
        items: [
          {
            title: "Herd Registry",
            url: "/animals/registry",
          },
          {
            title: "Growth Logs (ADG)",
            url: "/animals/growth",
          },
        ],
      },
      {
        title: "Medication & Health",
        url: "/health",
        icon: Icons.Calendar,
        items: [
          {
            title: "Treatment Logs",
            url: "/health/treatments",
          },
          {
            title: "Withdrawal Holds",
            url: "/health/withdrawals",
          },
        ],
      },
      {
        title: "Processing",
        url: "/slaughter",
        icon: Icons.Table,
        items: [
          {
            title: "Slaughter Schedule",
            url: "/slaughter/schedule",
          },
          {
            title: "Yield Calculator",
            url: "/slaughter/yield",
          },
        ],
      },
      {
        title: "Staff Management",
        url: "/team",
        icon: Icons.User,
        items: [],
      },
    ],
  },
  {
    label: "QUALITY & LOGISTICS",
    items: [
      {
        title: "Quality Control",
        url: "/qc",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Carcass Grading",
            url: "/qc/grading",
          },
          {
            title: "Cold Chain Telemetry",
            url: "/qc/cold-chain",
          },
        ],
      },
      {
        title: "Traceability",
        url: "/traceability",
        icon: Icons.Alphabet,
        items: [],
      },
      {
        title: "Inventory & Warehouse",
        url: "/inventory",
        icon: Icons.Table,
        items: [],
      },
      {
        title: "Distribution & Sales",
        url: "/sales",
        icon: Icons.PieChart,
        items: [],
      },
      {
        title: "Compliance & Audits",
        url: "/compliance",
        icon: Icons.Alphabet,
        items: [],
      },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      {
        title: "Settings",
        icon: Icons.Settings,
        items: [
          {
            title: "Users",
            url: "/settings/users",
          },
          {
            title: "Roles",
            url: "/settings/roles",
          },
          {
            title: "Permissions",
            url: "/settings/permissions",
          },
        ],
      },
    ],
  },
];
