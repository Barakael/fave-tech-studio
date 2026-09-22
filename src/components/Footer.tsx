import { useLang } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="py-12 border-t border-border/50 bg-card/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xl font-display font-bold text-gradient">Wayda Technologies</div>
          <p className="text-sm text-muted-foreground">
            © 2026 Wayda Technologies. {t("All rights reserved.", "Haki zote zimehifadhiwa.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
