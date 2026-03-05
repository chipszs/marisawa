import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, User, BriefcaseBusiness } from "lucide-react";
import { Button } from "@/components/ui/button";
import mariwasaLogo from "@/assets/mariwasa_logo.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Browse Jobs" },
    { to: "/applicant", label: "My Applications" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full hero-gradient">
            <img src={mariwasaLogo} alt="Mariwasa" className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold leading-tight">MARIWASA</span>
            <span className="text-[10px] font-medium leading-tight text-muted-foreground">Recruitment Portal</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/login">
            <Button variant="outline" size="sm" className="gap-2">
              <User className="h-4 w-4" /> Login
            </Button>
          </Link>
          <Link to="/hr">
            <Button size="sm" className="gap-2">
              <BriefcaseBusiness className="h-4 w-4" /> HR Portal
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-card p-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  isActive(link.to) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2" />
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" size="sm" className="w-full gap-2">
                <User className="h-4 w-4" /> Login
              </Button>
            </Link>
            <Link to="/hr" onClick={() => setMobileOpen(false)}>
              <Button size="sm" className="w-full gap-2">
                <BriefcaseBusiness className="h-4 w-4" /> HR Portal
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
