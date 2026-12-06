import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MenuIcon } from "lucide-react";

import { dummyProfileData } from "../../assets/assests";
import { getNavItems, type UserRole } from "./NavItems";
import SidebarContent from "./SidebarContent";

const Sidebar = () => {

  const { pathname } = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Temporary frontend testing data
  const role: UserRole = "EMPLOYEE";

  const userName =
    `${dummyProfileData.firstName} ${dummyProfileData.lastName}`;

  const navItems = getNavItems(role);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    window.location.href = "/login";
  };

  const sidebarProps = {
    userName,
    role,
    navItems,
    pathname,
    onCloseMobile: () => setMobileOpen(false),
    onLogout: handleLogout,
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg"
      >
        <MenuIcon size={20} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col h-full w-65 bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 text-white shrink-0 border-r border-white/4">

        <SidebarContent {...sidebarProps} />

      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 w-72 bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 text-white z-50 flex flex-col transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <SidebarContent {...sidebarProps} />

      </aside>
    </>
  );
};

export default Sidebar;