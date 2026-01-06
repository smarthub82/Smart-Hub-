import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Component, Search, Cog, BarChart } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const services = [
  {
    icon: Component,
    title: "Store Setup",
    subtitle: "Ecommerce Store Setup",
    description: "Custom theme selection, payments, taxes, shipping, and launch checklist handled for you, Traffic and Sales Strategy.",
    tags: ["Product architecture & collections", "Sales Funnel setup", "Checkout & Ecommerce Payments setup", "Policy pages & compliance basics"],
    linkText: "Learn more",
  },
  {
    icon: Code,
    title: "Design + CRO",
    subtitle: "Product Page Setup",
    description: "Building Product page that showcase the power of products and also attact visibility and trust.",
    tags: ["Thumbnail, Product Image Design", "Trust badges, reviews, social proof", "Heatmap‑driven iteration"],
    linkText: "View details",
  },
  {
    icon: Search,
    title: "Performance",
    subtitle: "Speed & Technical Optimization",
    description: "Image strategy, Liquid hygiene, app diet, and Core Web Vitals—because speed sells.",
    tags: ["Lazy‑loading & asset pipeline", "App audit & code bloat removal", "Analytics sanity check"],
    linkText: "See how",
  },
  {
    icon: BarChart,
    title: "Growth",
    subtitle: "AI‑Assisted Performance Marketing",
    description: "Profitable traffic, not vanity metrics. Paid + organic + retention with creative testing.",
    tags: ["Meta/Google campaigns & feed health", "Email/SMS lifecycle: welcome → winback", "Offer strategy & bundles/upsells"],
    linkText: "Learn more",
  },
   {
    icon: Cog,
    title: "Strategy",
    subtitle: "Funnel & Analytics Architecture",
    description: "Clarity on what’s working through proper tracking, dashboards, and A/B testing.",
    tags: ["GA4 + server‑side events basics", "Landing page experiments", "LTV/CAC reporting cadence"],
    linkText: "Learn more",
  },
  {
    icon: BarChart,
    title: "Retainers",
    subtitle: "Growth Retainer",
    description: "Monthly sprints: roadmap, deploy, learn. Fewer apps, better ops, higher margins.",
    tags: ["Quarterly growth sprints", "Backlog & experiment management", "Dedicated Slack/WhatsApp support"],
    linkText: "Learn more",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Services that <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">move the needle</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end ecommerce execution. From idea → revenue → retention.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 100}>
              <Card className="bg-card border-border h-full flex flex-col transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader>
                  <div className="mb-4">
                    <service.icon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                   <p className="text-sm text-muted-foreground pt-2">{service.subtitle}</p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{service.description}</p>
                   <div className="my-4 space-y-2">
                        {service.tags.map(tag => (
                            <div key={tag} className="flex items-center gap-2 text-sm text-muted-foreground/80">
                               <span>- {tag}</span>
                            </div>
                        ))}
                   </div>
                   <a href="#" className="mt-4 inline-flex items-center font-semibold text-accent hover:text-primary transition-colors">
                    {service.linkText} <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
