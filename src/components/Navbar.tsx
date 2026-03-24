import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, Globe, Menu, X } from "lucide-react";

const Navbar = () => {
  const { lang, toggleLang, t } = useLang();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#home", label: t("Home", "Nyumbani") },
    { href: "#services", label: t("Services", "Huduma") },
    { href: "#about", label: t("About", "Kuhusu") },
    { href: "#contact", label: t("Contact", "Wasiliana") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="#home" className="text-2xl font-display font-bold text-gradient">
          FAVE Technologies
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-primary hover:bg-accent transition-colors">
            <Globe className="w-4 h-4" />
            {lang === "en" ? "SW" : "EN"}
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent transition-colors">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-muted-foreground">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-border px-4 pb-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-muted-foreground hover:text-primary">
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-primary hover:bg-accent">
              <Globe className="w-4 h-4" />
              {lang === "en" ? "SW" : "EN"}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
