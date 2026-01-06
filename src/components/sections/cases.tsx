import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { FadeIn } from "@/components/fade-in";

const caseStudies = [
    {
        title: "E-commerce Store",
        imageId: "case-ecommerce",
        metrics: [
            { value: "+145%", label: "Sales Growth" },
            { value: "2.3s", label: "Load Time" },
            { value: "+89%", label: "ROAS" },
        ],
    },
    {
        title: "SaaS Platform",
        imageId: "case-saas",
        metrics: [
            { value: "+234%", label: "Signups" },
            { value: "98%", label: "Uptime" },
            { value: "+67%", label: "Retention" },
        ],
    },
];

const CaseCard = ({ title, imageId, metrics, index }: (typeof caseStudies)[0] & { index: number }) => {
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
                    <h3 className="text-2xl lg:text-3xl font-bold mb-6">{title}</h3>
                    <div className="grid grid-cols-3 gap-4">
                        {metrics.map(metric => (
                            <div key={metric.label} className="text-center">
                                <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">{metric.value}</p>
                                <p className="text-xs text-muted-foreground">{metric.label}</p>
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
                        Recent <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Success Stories</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                       Real results from real projects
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
import { cn } from "@/lib/utils";
export default Cases;
