import {
  LayoutDashboard,
  Users,
  UserCog,
  ShieldCheck,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileText,
  Wallet,
  FolderKanban,
  ListTodo,
  ChartNoAxesCombined,
  FileBarChart,
  ScrollText,
  Settings,
  UserRound,
  Clock,
  Plane,
  Target,
  Bell,
  type LucideIcon,
} from "lucide-react";

/**
 * These role values must match the role values used by your backend later.
 * For now, they are used by the frontend only.
 */
export type UserRole = "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

export interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

const adminNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "User Management", href: "/users", icon: UserCog },
  { name: "Roles & Permissions", href: "/roles-permissions", icon: ShieldCheck },
  { name: "Attendance", href: "/attendance", icon: CalendarCheck },
  { name: "Leave Management", href: "/leave", icon: Plane },
  { name: "Payslip", href: "/payslip", icon: Wallet },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Tasks", href: "/tasks", icon: ListTodo },
  { name: "Performance", href: "/performance", icon: ChartNoAxesCombined },
  { name: "Reports & Analytics", href: "/reports", icon: FileBarChart },
  { name: "Audit Logs", href: "/audit-logs", icon: ScrollText },
  { name: "Company Settings", href: "/settings", icon: Settings },
  { name: "My Profile", href: "/profile", icon: UserRound },
];

const hrNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Employee Directory", href: "/employees", icon: Users },
  { name: "Onboarding & Accounts", href: "/onboarding", icon: UserCog },
  { name: "Attendance", href: "/attendance", icon: CalendarCheck },
  { name: "Leave Requests", href: "/leave", icon: Plane },
  { name: "Leave Calendar", href: "/leave-calendar", icon: CalendarDays },
  { name: "Payslip", href: "/payslip", icon: Wallet },
  { name: "Performance Reviews", href: "/performance", icon: Target },
  { name: "Reports & Exports", href: "/reports", icon: FileBarChart },
  { name: "Holidays & Policies", href: "/policies", icon: FileText },
  { name: "My Profile", href: "/profile", icon: UserRound },
];

const managerNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Team", href: "/team", icon: Users },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Task Board", href: "/tasks", icon: ListTodo },
  { name: "Attendance & Leave", href: "/team-attendance-leave", icon: CalendarCheck },
  { name: "Performance & Goals", href: "/performance", icon: Target },
  { name: "Team Reports", href: "/reports", icon: FileBarChart },
  { name: "My Profile", href: "/profile", icon: UserRound },
];

const employeeNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Profile", href: "/profile", icon: UserRound },
  { name: "My Attendance", href: "/my-attendance", icon: Clock },
  { name: "My Leave", href: "/my-leave", icon: Plane },
  { name: "My Tasks", href: "/my-tasks", icon: ClipboardList },
  { name: "My Salary", href: "/my-salary", icon: Wallet },
  { name: "My Goals & Reviews", href: "/my-performance", icon: Target },
  { name: "Notifications", href: "/notifications", icon: Bell },
];

/**
 * Returns the navigation links available to the selected role.
 * This controls what the frontend displays; backend authorization
 * must still protect every API endpoint and restricted resource.
 */
export const getNavItems = (role: UserRole): NavItem[] => {
  switch (role) {
    case "ADMIN":
      return adminNavItems;
    case "HR":
      return hrNavItems;
    case "MANAGER":
      return managerNavItems;
    case "EMPLOYEE":
      return employeeNavItems;
    default: {
      const exhaustiveCheck: never = role;
      return exhaustiveCheck;
    }
  }
};
