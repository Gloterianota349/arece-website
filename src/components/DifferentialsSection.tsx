import { Sparkles, Leaf, Package, MapPin, Shield, Check } from "lucide-react";
const DifferentialsSection = () => {
  const differentials = [{
    icon: Sparkles,
    title: "Perfume + Repelente",
    description: "Combina a essência e o aroma de um perfume com a proteção de um repelente"
  }, {
    icon: Leaf,
    title: "100% Natural",
    description: "Composto inteiramente de produtos naturais, sem ingredientes tóxicos"
  }, {
    icon: Package,
    title: "Formato Prático",
    description: "Embalagem sustentável em papel kraft, fácil de transportar"
  }, {
    icon: MapPin,
    title: "Origem Brasileira",
    description: "Utiliza um ativo nativo da biodiversidade brasileira"
  }, {
    icon: Shield,
    title: "Proteção Garantida",
    description: "Eficácia comprovada contra o Aedes aegypti e outros mosquitos"
  }];
  const reasons = ["Perfume e repelente no mesmo produto", "Natural e seguro para uso diário", "Fragrância leve e agradável", "Embalagem ecológica", "Fácil de aplicar e transportar", "Baseado em pesquisa científica", "Combate às arboviroses"];
  return <section id="diferenciais" className="relative py-24 md:py-28 bg-primary text-primary-foreground organic-section">
      <svg aria-hidden="true" focusable="false" className="organic-divider organic-divider-top" viewBox="0 0 1440 48" preserveAspectRatio="none"><path d="M0 0H1440V14C1080 50 360 50 0 14Z" /></svg>
      <svg aria-hidden="true" focusable="false" className="organic-divider organic-divider-bottom" viewBox="0 0 1440 48" preserveAspectRatio="none"><path d="M0 48H1440V34C1080 -2 360 -2 0 34Z" /></svg>
      <div className="container mx-auto px-4">
        <div data-scroll-entry="up" className="text-center mb-12 md:mb-16">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            O que nos diferencia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mt-2 mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Uma solução inovadora que une o melhor da natureza brasileira com a ciência
          </p>
        </div>

        <div className="differentials-grid mb-16 md:mb-20">
          {differentials.map((diff, index) => <div key={diff.title} data-scroll-entry="up" className={`differential-card tactile-card p-6 md:p-8 bg-primary-foreground/10 rounded-2xl border border-primary-foreground/20 ${index === 0 ? "differential-featured" : ""} ${index === 4 ? "differential-protection" : ""}`}>
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                <diff.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className={`${index === 0 ? "text-2xl md:text-3xl" : "text-xl"} font-display mb-3`}>{diff.title}</h3>
              <p className="text-primary-foreground/80 leading-relaxed">{diff.description}</p>
            </div>)}
        </div>

        {/* Why Choose Section */}
        <div data-scroll-entry="up" className="bg-accent/20 rounded-3xl p-8 md:p-12 border border-accent/30">
          <h3 className="text-3xl sm:text-4xl font-display text-center mb-8 text-primary-foreground">
            Por que escolher Arecê?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reasons.map((reason, index) => <div key={index} data-scroll-entry="up" className="flex items-center gap-3 p-4 bg-accent/10 rounded-xl border border-accent/20">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-accent-foreground" />
                </div>
                <span className="text-primary-foreground">{reason}</span>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
};
export default DifferentialsSection;