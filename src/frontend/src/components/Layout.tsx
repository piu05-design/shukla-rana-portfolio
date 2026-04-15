import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Instagram, Linkedin, Menu, Twitter, X, Youtube } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";

const navLinks = [
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

function scrollToSection(id: string) {
  const el = document.querySelector(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentPath = routerState.location.pathname;
  const prevPathRef = useState(currentPath);
  if (prevPathRef[0] !== currentPath) {
    prevPathRef[1](currentPath);
    setMenuOpen(false);
  }

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      scrollToSection(href.replace("/", ""));
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-card border-b border-border transition-smooth",
          scrolled ? "shadow-gold-glow" : "shadow-none",
        )}
        data-ocid="header"
      >
        <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="nav.logo_link"
          >
            <div className="w-8 h-8 gradient-gold rounded-md flex items-center justify-center flex-shrink-0 shadow-gold-glow">
              <span className="font-display text-primary-foreground font-bold text-sm leading-none">
                SR
              </span>
            </div>
            <span className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors-smooth">
              Shukla Rana
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            data-ocid="nav.desktop"
          >
            {navLinks.map((link) =>
              link.href.startsWith("/#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors-smooth"
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}_link`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors-smooth"
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}_link`}
                >
                  {link.label}
                </Link>
              ),
            )}
            <Link to="/contact">
              <Button variant="hire" size="sm" data-ocid="nav.hire_me_button">
                Hire Me
              </Button>
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-foreground hover:bg-muted/60 transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="nav.mobile_menu_button"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            menuOpen ? "max-h-96 border-t border-border" : "max-h-0",
          )}
          data-ocid="nav.mobile_menu"
        >
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.href.startsWith("/#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="py-2.5 px-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-colors-smooth"
                  data-ocid={`nav.mobile_${link.label.toLowerCase().replace(" ", "_")}_link`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="py-2.5 px-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-colors-smooth"
                  data-ocid={`nav.mobile_${link.label.toLowerCase().replace(" ", "_")}_link`}
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="pt-2">
              <Link to="/contact" className="block">
                <Button
                  variant="hire"
                  size="md"
                  className="w-full"
                  data-ocid="nav.mobile_hire_me_button"
                >
                  Hire Me
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-primary/30" data-ocid="footer">
        <div className="container mx-auto px-4 md:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 gradient-gold rounded flex items-center justify-center shadow-gold-glow">
                <span className="font-display text-primary-foreground font-bold text-xs">
                  SR
                </span>
              </div>
              <span className="font-display font-semibold text-foreground">
                Shukla Rana
              </span>
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground order-last md:order-none">
              Shukla Rana &copy; {new Date().getFullYear()} &mdash;{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors-smooth"
              >
                Built with caffeine.ai
              </a>
            </p>

            {/* Social Links */}
            <div
              className="flex items-center gap-3"
              data-ocid="footer.social_links"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  data-ocid={`footer.${label.toLowerCase()}_link`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
