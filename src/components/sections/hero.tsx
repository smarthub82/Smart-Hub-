import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "33", label: "Projects Completed" },
    { value: "88", label: "Happy Clients" },
];

const Hero = () => {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-portrait');
  return (
    <section id="home" className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-40 pb-20 text-center">
      
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
                <FadeIn>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight">
                    Muhammad <br />
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Suleiman
                    </span>
                    </h1>
                </FadeIn>
                <FadeIn delay={200}>
                    <p className="mx-auto max-w-2xl md:mx-0 text-lg text-muted-foreground mb-10">
                    I build high-performing Shopify stores that sell.
                    </p>
                </FadeIn>
                <FadeIn delay={400} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-12">
                    <Button size="lg" className="rounded-full font-bold text-white bg-gradient-to-r from-primary to-accent hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all w-full sm:w-auto">
                    Start a project
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full font-bold bg-transparent border-2 border-border hover:border-primary transition-all w-full sm:w-auto">
                    See outcomes
                    </Button>
                </FadeIn>
            </div>
             <FadeIn delay={600} className="relative aspect-square max-w-md mx-auto">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt="Portrait of Muhammad Suleiman"
                        fill
                        className="object-cover rounded-full"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                )}
            </FadeIn>
        </div>
      
      <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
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
