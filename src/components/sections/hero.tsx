import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

const stats = [
    { value: "150+", label: "Projects" },
    { value: "85+", label: "Happy Clients" },
    { value: "5+", label: "Years Experience" },
    { value: "98%", label: "Success Rate" },
];

const Hero = () => {
  return (
    <section id="home" className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-40 pb-20 text-center">
      <FadeIn>
        <div className="inline-block rounded-full bg-primary/10 border border-primary/30 px-4 py-1.5 text-sm font-semibold text-primary mb-6">
          ✨ Available for Projects
        </div>
      </FadeIn>
      <FadeIn delay={200}>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight">
          Crafting Digital<br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Experiences
          </span>
        </h1>
      </FadeIn>
      <FadeIn delay={400}>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10">
          Transforming ideas into stunning websites that drive results. Specialized in modern web design, development, and digital marketing.
        </p>
      </FadeIn>
      <FadeIn delay={600} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <Button size="lg" className="rounded-full font-bold text-white bg-gradient-to-r from-primary to-accent hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all w-full sm:w-auto">
          Start a Project →
        </Button>
        <Button size="lg" variant="outline" className="rounded-full font-bold bg-transparent border-2 border-border hover:border-primary transition-all w-full sm:w-auto">
          View Work
        </Button>
      </FadeIn>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {stats.map((stat, index) => (
          <FadeIn key={stat.label} delay={800 + index * 100}>
            <div className="text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Hero;
