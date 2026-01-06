import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { FadeIn } from "@/components/fade-in";
import { cn } from "@/lib/utils";

const caseStudies = [
    {
        title: "Lifestyle apparel storefront",
        imageId: "case-apparel",
        subtitle: "Apparel D2C",
        description: "Rebuilt PDP, simplified nav, added bundles & UGC.",
        metrics: [
            { value: "+38%", label: "CR" },
            { value: "-32%", label: "TTFB" },
            { value: "+21%", label: "AOV" },
        ],
    },
    {
        title: "Beauty & skincare PDP",
        imageId: "case-skincare",
        subtitle: "Beauty & Skincare",
        description: "Landing system for ads + quiz + reviews integration.",
        metrics: [
            { value: "+54%", label: "Paid ROAS" },
            { value: "+27%", label: "Email Rev" },
            { value: "-40%", label: "Bounce" },
        ],
    },
    {
        title: "Athletic footwear homepage",
        imageId: "case-footwear",
        subtitle: "Footwear Brand",
        description: "Speed sprint + checkout trust & microcopy overhaul.",
        metrics: [
            { value: "CLS < 0.05", label: "" },
            { value: "LCP 1.9s", label: "" },
            { value: "+16%", label: "CR" },
        ],
    }
];

const CaseCard = ({ title, subtitle, description, imageId, metrics, index }: (typeof caseStudies)[0] & { index: number }) => {
    const image = PlaceHolderImages.find(p => p.id === imageId);
    return (
        <FadeIn delay={index * 200}>
        <div className="bg-card rounded-lg overflow-hidden border border-border transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20">
            <div className="grid md:grid-cols-2">
                <div className={cn("relative h-64 md:h-auto", index % 2 !== 0 && "md:order-2")}>
                    {image && (
                         <Image
                            src={image.imageUrl}
                            alt={title}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                         />
                    )}
                </div>
                <div className="p-8 lg:p-12">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-2">{title}</h3>
                    <p className="text-primary font-semibold mb-4">{subtitle}</p>
                    <p className="text-muted-foreground mb-6">{description}</p>
                    <div className="grid grid-cols-3 gap-4">
                        {metrics.map(metric => (
                            <div key={metric.value} className="text-center">
                                <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">{metric.value}</p>
                                {metric.label && <p className="text-xs text-muted-foreground">{metric.label}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        </FadeIn>
    );
};

const Cases = () => {
    return (
        <section id="cases" className="py-20 lg:py-32 bg-background">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                        Recent <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">wins</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                       A snapshot of outcomes after design + CRO + speed + marketing alignment.
                    </p>
                </FadeIn>

                <div className="space-y-8">
                   {caseStudies.map((study, index) => (
                       <CaseCard key={study.title} {...study} index={index} />
                   ))}
                </div>
            </div>
        </section>
    )
}
export default Cases;
