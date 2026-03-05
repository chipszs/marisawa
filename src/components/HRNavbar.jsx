import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Users, BriefcaseBusiness, BarChart3, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import mariwasaLogo from "@/assets/mariwasa_logo.png";

const HRNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: "/hr", label: "Applicants", icon: Users },
    { to: "/hr/jobs", label: "Manage Jobs", icon: BriefcaseBusiness },
    { to: "/hr/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/hr" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full hero-gradient">
            <img src={mariwasaLogo} alt="Mariwasa" className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold leading-tight">MARIWASA</span>
            <span className="text-[10px] font-medium leading-tight text-primary">HR Admin Portal</span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <span className="text-xs text-muted-foreground">HR Admin</span>
          <Link to="/login">
            <Button variant="outline" size="sm" className="gap-2">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t bg-card p-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
                  isActive(link.to) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
            <hr className="my-2" />
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" size="sm" className="w-full gap-2">
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default HRNavbar;
