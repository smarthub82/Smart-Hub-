import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code2, Paintbrush, Sparkles, TrendingUp } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const services = [
  {
    icon: Paintbrush,
    title: "Web Design",
    description: "Modern, responsive websites that convert visitors into customers",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Full-stack development with cutting-edge technologies",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Data-driven strategies to grow your online presence",
  },
  {
    icon: Sparkles,
    title: "Branding",
    description: "Memorable brand identities that resonate with your audience",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Services that <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">drive results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end solutions for your digital needs
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 100}>
              <Card className="bg-card border-border h-full flex flex-col transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader>
                  <div className="mb-4">
                    <service.icon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{service.description}</p>
                   <a href="#" className="mt-4 inline-flex items-center font-semibold text-accent hover:text-primary transition-colors">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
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
