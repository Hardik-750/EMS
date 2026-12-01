import {
  UserIcon,
  XIcon,
} from "lucide-react";

import {
  type NavItem,
  type UserRole,
} from "./NavItems";
import { Link } from "react-router-dom";

interface SidebarContentProps {
  userName: string;
  role: UserRole;
  navItems: NavItem[];
  pathname: string;
  onCloseMobile: () => void;
  onLogout: () => void;
}

const roleLabels: Record<UserRole, string> = {
  ADMIN: "Administrator",
  HR: "HR Manager",
  MANAGER: "Manager",
  EMPLOYEE: "Employee",
};

const SidebarContent = ({
  userName,
  role,
  navItems,
  pathname,
  onCloseMobile,
  onLogout,
}: SidebarContentProps) => {
  return (
    <>
      {/* Brand Header */}
      <div className="px-5 pt-6 pb-5 border-b border-white/6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <UserIcon className="text-white size-7" />

            <div>
              <p className="font-semibold text-[13px] text-white">
                Employee MS
              </p>

              <p className="text-[11px] text-slate-500">
                Management System
              </p>
            </div>

          </div>

          <button
            onClick={onCloseMobile}
            className="lg:hidden text-slate-400 hover:text-white p-1"
            aria-label="Close sidebar"
          >
            <XIcon size={20} />
          </button>

        </div>
      </div>

      {/* User Profile */}
      <div className="mx-3 mt-4 mb-1 p-3 rounded-lg bg-white/3 border border-white/4">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center ring-1 ring-white/10 shrink-0">
            <span className="text-slate-400 text-xs font-semibold">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>

          <div className="min-w-0">
            <p className="text-[13px] font-medium text-slate-200 truncate">
              {userName}
            </p>

            <p className="text-[11px] text-slate-500 truncate">
              {roleLabels[role]}
            </p>
          </div>

        </div>
      </div>

      {/* Navigation Label */}
      <div className="px-5 pt-5 pb-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Navigation
        </p>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">

        {navItems.map((item) => {

          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              to={item.href}
              className={`relative group flex items-center gap-3
                px-3 py-2.5 rounded-lg text-sm font-medium
                transition-colors duration-200
                ${
                  isActive
                    ? "bg-indigo-500/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive
                    ? "text-indigo-300"
                    : "text-slate-400 group-hover:text-slate-300"
                }`}
              />

              <span className="flex-1">
                {item.name}
              </span>

              {isActive && (
                <span className="text-indigo-400">›</span>
              )}

            </Link>
          );
        })}

      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/6">

        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-[13px] font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/8 transition-all"
        >
          Logout
        </button>

      </div>
    </>
  );
};

export default SidebarContent;