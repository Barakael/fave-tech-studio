import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  const { t } = useLang();

  const stats = [
    { value: "50+", label: t("Projects Delivered", "Miradi Iliyokamilika") },
    { value: "30+", label: t("Happy Clients", "Wateja Wenye Furaha") },
    { value: "5+", label: t("Years Experience", "Miaka ya Uzoefu") },
    { value: "24/7", label: t("Support", "Msaada") },
  ];

  const highlights = [
    t("Based in Dar es Salaam, Tanzania", "Makao makuu Dar es Salaam, Tanzania"),
    t("Expert team of developers & engineers", "Timu ya wataalamu wa watengenezaji na wahandisi"),
    t("Agile development methodology", "Mbinu ya maendeleo ya Agile"),
    t("Committed to African tech innovation", "Tumejitolea kwa ubunifu wa teknolojia ya Afrika"),
  ];

  return (
    <section id="about" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              {t("About Us", "Kuhusu Sisi")}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 mb-6">
              {t("Driving Innovation in ", "Tunaendesha Ubunifu ")}
              <span className="text-gradient">{t("East Africa", "Afrika Mashariki")}</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t(
                "Wayda Technologies is a Tanzanian software and technology company dedicated to building innovative digital solutions. We combine global best practices with deep local understanding to deliver systems that truly make a difference.",
                "Wayda Technologies ni kampuni ya programu na teknolojia ya Tanzania inayojitolea kujenga suluhisho za kidijitali za ubunifu. Tunachanganya mbinu bora za kimataifa na uelewa wa kina wa ndani kutoa mifumo inayoleta mabadiliko ya kweli."
              )}
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl p-8 text-center bg-card/50 backdrop-blur-sm border border-border/40 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient mb-2">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
