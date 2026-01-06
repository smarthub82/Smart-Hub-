import { FadeIn } from "@/components/fade-in";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const sections = [
    {
        number: 1,
        title: "Behavior Synchronization Analysis",
        description: "We keep a close eye on how users navigate your site—tracking their movements, click paths, time spent on pages, exit points, and how they interact with products. By gathering these insights, we establish a performance baseline that highlights where engagement thrives and where users tend to drop off. This information helps us fine-tune elements like page flow, section hierarchy, and product placement."
    },
    {
        number: 2,
        title: "Adaptive Experience Refinement",
        description: "FlowSync AI assesses various factors such as load times, layout logic, content relevance, and visual flow. Based on this analysis, we suggest targeted adjustments that enhance clarity and minimize decision-making friction. Our refinements are grounded in measurable data, ensuring that every change actively supports users on their journey to checkout."
    },
    {
        number: 3,
        title: "Sales Impact Modeling",
        description: "Before we roll out any optimizations, FlowSync AI models the potential impact on conversion rates, cart values, and abandonment rates. We only implement changes that show a clear, positive signal. This approach keeps our improvement cycle focused solely on boosting revenue outcomes."
    },
];

const FlowSync = () => {
    const image = PlaceHolderImages.find(p => p.id === 'flowsync-viz');
    return (
        <section id="flow-sync" className="py-20 lg:py-32 bg-background/50">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-12">
                    <h2 className="text-lg font-semibold uppercase tracking-wider text-accent mb-2">Newest Strategy for Ecommerce</h2>
                    <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                        FlowSync AI: The Ultimate Optimization Framework for Your Website
                    </h3>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Welcome to FlowSync AI, an innovative framework crafted to supercharge your website's performance and boost sales through ongoing, data-driven tweaks. This strategy harmonizes user behavior, store layout, and conversion signals into a seamless system that minimizes friction and maximizes revenue efficiency.
                    </p>
                </FadeIn>
                <FadeIn delay={200} className="relative aspect-video max-w-4xl mx-auto mb-16 rounded-lg overflow-hidden border border-border shadow-lg">
                    {image && (
                         <Image
                            src={image.imageUrl}
                            alt="FlowSync AI Visualization"
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                         />
                    )}
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {sections.map((section, index) => (
                        <FadeIn key={section.number} delay={400 + index * 200}>
                            <div>
                                <div className="flex items-center gap-4 mb-4">
                                     <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">{section.number}</span>
                                     <h4 className="text-xl font-bold">{section.title}</h4>
                                </div>
                                <p className="text-muted-foreground">{section.description}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={1000} className="text-center mt-16">
                     <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        With FlowSync AI, you can say goodbye to guesswork. We connect real user behavior with precise optimization strategies, creating an e-commerce environment that adapts continuously, loads quickly, converts effectively, and drives higher sales performance—all backed by verifiable data at every step.
                    </p>
                </FadeIn>
            </div>
        </section>
    );
}

export default FlowSync;
