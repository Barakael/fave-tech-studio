import { useLang } from "@/contexts/LanguageContext";
import { Code2, Smartphone, Brain, Cpu, Network } from "lucide-react";

const ServicesSection = () => {
  const { t } = useLang();

  const services = [
    {
      icon: Code2,
      title: t("Software Development", "Utengenezaji wa Programu"),
      desc: t(
        "Custom web and enterprise software solutions tailored to your business needs with modern technologies.",
        "Suluhisho za programu za wavuti na biashara zilizoundwa kwa mahitaji yako kwa teknolojia za kisasa."
      ),
    },
    {
      icon: Smartphone,
      title: t("Mobile App Development", "Utengenezaji wa Programu za Simu"),
      desc: t(
        "Native and cross-platform mobile applications that deliver seamless experiences on iOS and Android.",
        "Programu za simu za asili na jukwaa-msalaba zinazotoa uzoefu bora kwenye iOS na Android."
      ),
    },
    {
      icon: Brain,
      title: t("Machine Learning & AI", "Ujifunzaji wa Mashine na AI"),
      desc: t(
        "Intelligent solutions powered by machine learning, natural language processing, and predictive analytics.",
        "Suluhisho mahiri zinazotumia ujifunzaji wa mashine, usindikaji wa lugha asilia, na uchambuzi wa kitabiri."
      ),
    },
    {
      icon: Cpu,
      title: t("IoT Integration", "Muunganisho wa IoT"),
      desc: t(
        "Connect physical devices to the digital world with robust IoT platforms and real-time monitoring.",
        "Unganisha vifaa vya kimwili na ulimwengu wa kidijitali kwa majukwaa imara ya IoT na ufuatiliaji wa wakati halisi."
      ),
    },
    {
      icon: Network,
      title: t("Smart System Solutions", "Suluhisho za Mifumo Mahiri"),
      desc: t(
        "End-to-end smart automation systems for homes, offices, and industrial environments.",
        "Mifumo kamili ya otomatiki mahiri kwa nyumba, ofisi, na mazingira ya viwandani."
      ),
    },
  ];

  return (
    <section id="services" className="py-24 section-elevated">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            {t("What We Do", "Tunachofanya")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 mb-4">
            {t("Our ", "Huduma ")}
            <span className="text-gradient">{t("Services", "Zetu")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t(
              "We provide world-class technology solutions designed to transform and elevate your business.",
              "Tunatoa suluhisho za teknolojia za kiwango cha kimataifa zilizoundwa kubadilisha na kuinua biashara yako."
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/40 hover:border-primary/40 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
