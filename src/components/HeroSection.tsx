import { useLang } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with entrance animation */}
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover animate-hero-bg-in"
        width={1920}
        height={1080}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />

      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="opacity-0 animate-hero-content-in" style={{ animationDelay: "1.2s" }}>
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10">
            <span className="text-sm font-medium text-primary">
              {t("Innovating Africa's Digital Future", "Tunabunifu Mustakabali wa Kidijitali wa Afrika")}
            </span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight max-w-4xl mx-auto mb-6 opacity-0 animate-hero-content-in" style={{ animationDelay: "1.5s" }}>
          <span className="text-foreground">
            {t("Building ", "Tunajenga ")}
          </span>
          <span className="text-gradient">
            {t("Smart Solutions", "Suluhisho Mahiri")}
          </span>
          <br />
          <span className="text-foreground">
            {t("for Tomorrow", "kwa Kesho")}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-hero-content-in" style={{ animationDelay: "1.8s" }}>
          {t(
            "We craft cutting-edge software, AI solutions, and smart systems that empower businesses across Tanzania and beyond.",
            "Tunatengeneza programu za hali ya juu, suluhisho za AI, na mifumo mahiri inayowezesha biashara kote Tanzania na zaidi."
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-hero-content-in" style={{ animationDelay: "2.1s" }}>
          <a href="#services" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-blue">
            {t("Our Services", "Huduma Zetu")}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-yellow">
            {t("Get in Touch", "Wasiliana Nasi")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
