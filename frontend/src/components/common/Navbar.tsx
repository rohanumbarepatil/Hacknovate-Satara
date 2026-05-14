import { Bell, Menu, ShieldCheck, Siren, UserCircle2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/maps", label: "Maps" },
  { to: "/sos", label: "SOS" },
  { to: "/contacts", label: "Contacts" },
  { to: "/incident-report", label: "Report" }
];

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/dashboard" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <ShieldCheck className="size-5 text-aiblue" />
          RakshakAI
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm transition ${isActive ? "bg-white/10" : "text-silver-gray hover:text-offwhite"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <span className="text-xs tabular-nums text-silver-gray">
            {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </span>
          <Button variant="outline" className="size-9 p-0">
            <Bell className="size-4" />
          </Button>
          <Link to="/sos">
            <Button variant="danger">
              <Siren className="size-4" />
              Emergency
            </Button>
          </Link>
          <div className="relative">
            <Button variant="ghost" onClick={() => setProfileOpen((s) => !s)}>
              <UserCircle2 className="size-4" />
              {user?.name ?? "Profile"}
            </Button>
            {profileOpen && (
              <div className="absolute right-0 top-11 w-44 rounded-xl border border-white/10 bg-charcoal p-2">
                <p className="px-2 py-1 text-xs text-silver-gray">{user?.email}</p>
                <button className="w-full rounded-lg px-2 py-2 text-left text-sm hover:bg-white/10" onClick={logout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
        <Button variant="ghost" className="md:hidden" onClick={() => setOpen((s) => !s)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>
      {open && (
        <div className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-silver-gray">
              {item.label}
            </NavLink>
          ))}
          <Link to="/sos" onClick={() => setOpen(false)}>
            <Button variant="danger" className="mt-2 w-full">
              <Siren className="size-4" />
              Emergency
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
};
