import { useLang } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const { t } = useLang();

  return (
    <section id="contact" className="py-24 section-elevated">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            {t("Get In Touch", "Wasiliana Nasi")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 mb-4">
            {t("Let's Build ", "Tuanze Kujenga ")}
            <span className="text-gradient">{t("Together", "Pamoja")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t(
              "Ready to transform your business with technology? Reach out and let's discuss your next project.",
              "Uko tayari kubadilisha biashara yako kwa teknolojia? Wasiliana nasi tujadili mradi wako ujao."
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold mb-1">Email</h4>
                <p className="text-muted-foreground text-sm">info@Waydatechnologies.co.tz</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold mb-1">{t("Phone", "Simu")}</h4>
                <p className="text-muted-foreground text-sm">+255 XXX XXX XXX</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold mb-1">{t("Location", "Mahali")}</h4>
                <p className="text-muted-foreground text-sm">Dar es Salaam, Tanzania</p>
              </div>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={t("Your Name", "Jina Lako")}
                className="w-full px-4 py-3 rounded-lg bg-card/60 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 backdrop-blur-sm"
              />
              <input
                type="email"
                placeholder={t("Your Email", "Barua Pepe Yako")}
                className="w-full px-4 py-3 rounded-lg bg-card/60 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 backdrop-blur-sm"
              />
            </div>
            <input
              type="text"
              placeholder={t("Subject", "Mada")}
              className="w-full px-4 py-3 rounded-lg bg-card/60 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 backdrop-blur-sm"
            />
            <textarea
              rows={5}
              placeholder={t("Your Message", "Ujumbe Wako")}
              className="w-full px-4 py-3 rounded-lg bg-card/60 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 backdrop-blur-sm resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-blue"
            >
              <Send className="w-4 h-4" />
              {t("Send Message", "Tuma Ujumbe")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
